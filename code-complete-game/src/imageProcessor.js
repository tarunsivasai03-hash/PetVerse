import pandaImgSrc from "./pet/panda_spritesheet.png";
import pandaImgSrc2 from "./pet/panda_spritesheet_2.png";
import pandaEggSrc from "./pet/panda_egg_spritesheet.png";
import pandaEatingSrc from "./pet/panda_eating_spritesheet.png";
import pandaHungrySrc from "./pet/panda_hungry_spritesheet.png";
import pandaPoopingSrc from "./pet/panda_pooping_spritesheet.png";
import pandaCelebrateSrc from "./pet/panda_celebrate_spritesheet.png";
import pandaSleepSrc from "./pet/panda_sleep_spritesheet.png";
import pandaDeadSrc from "./pet/panda_dead_spritesheet.png";
import pandaUmbrellaSrc from "./pet/panda_umbrella_spritesheet.png";
import pandaSnowSrc from "./pet/panda_snow_spritesheet.png";
import cowboyHatSrc from "./pet/cowboy_hat.png";
import sunglassesSrc from "./pet/sunglasses.png";

// Process a single accessory image: remove green background, store as CSS variable
function processAccessory(src, cssVarName) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // Proper Chroma Key (Green Screen) removal with edge smoothing
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        if (a === 0) continue;

        // Is it definitively the green background?
        if (g > 100 && g > r * 1.4 && g > b * 1.4) {
          data[i + 3] = 0; // Make transparent
        } 
        // Is it a blended edge pixel (anti-aliasing)?
        else if (g > r && g > b) {
          const maxRB = Math.max(r, b);
          const greenDiff = g - maxRB;
          
          // Reduce opacity based on how "green" it is
          data[i + 3] = Math.max(0, a - (greenDiff * 4));
          // Remove the green color cast from the edge pixel
          data[i + 1] = maxRB; 
        }
      }
      ctx.putImageData(imageData, 0, 0);

      // Crop to content bounding box
      let minX = canvas.width, maxX = 0, minY = canvas.height, maxY = 0;
      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          if (data[(y * canvas.width + x) * 4 + 3] > 10) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      const cropW = maxX - minX + 1;
      const cropH = maxY - minY + 1;
      const cropCanvas = document.createElement("canvas");
      cropCanvas.width = cropW;
      cropCanvas.height = cropH;
      const cropCtx = cropCanvas.getContext("2d");
      cropCtx.drawImage(canvas, minX, minY, cropW, cropH, 0, 0, cropW, cropH);

      const dataUrl = cropCanvas.toDataURL("image/png");
      document.documentElement.style.setProperty(cssVarName, `url(${dataUrl})`);
      console.log(`Accessory ${cssVarName} processed.`);
      resolve();
    };
    img.onerror = () => {
      console.warn(`Could not load accessory ${src}`);
      resolve();
    };
  });
}


// Helper to extract and slice a single spritesheet
function processSheet(src, startIndex, expectedFrames = 5) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // Find the most frequent color in the image to use as the background color
      const colorCounts = {};
      let maxCount = 0;
      let bgR = 0, bgG = 255, bgB = 0; // Default
      
      // Sample every 4th pixel to be fast
      for (let i = 0; i < data.length; i += 16) {
        if (data[i+3] < 128) continue; // Ignore transparent
        
        // Group similar colors by rounding to nearest 10
        const r = Math.round(data[i] / 10) * 10;
        const g = Math.round(data[i+1] / 10) * 10;
        const b = Math.round(data[i+2] / 10) * 10;
        const key = `${r},${g},${b}`;
        
        colorCounts[key] = (colorCounts[key] || 0) + 1;
      }
      
      bgR = 0;
      bgG = 255;
      bgB = 0;
      maxCount = 0;
      for (const [key, count] of Object.entries(colorCounts)) {
        const parts = key.split(",");
        const r = parseInt(parts[0]);
        const g = parseInt(parts[1]);
        const b = parseInt(parts[2]);
        
        // Ignore purely white or purely black backgrounds 
        // to avoid accidentally deleting the panda's body or outlines
        if ((r > 240 && g > 240 && b > 240) || (r < 15 && g < 15 && b < 15)) {
          continue;
        }

        if (count > maxCount) {
          maxCount = count;
          bgR = r;
          bgG = g;
          bgB = b;
        }
      }
      
      const tolerance = 100; // wide enough to catch green fringe, tight enough to not delete white pandas

      // Remove background
      for (let i = 0; i < data.length; i += 4) {
        if (
          Math.abs(data[i] - bgR) < tolerance &&
          Math.abs(data[i + 1] - bgG) < tolerance &&
          Math.abs(data[i + 2] - bgB) < tolerance
        ) {
          data[i + 3] = 0; // Transparent
        }
      }
      ctx.putImageData(imageData, 0, 0);

      // Optimize vertical band scanning depending on spritesheet type
      const isSnow = src.includes("panda_snow_spritesheet");
      const minY = isSnow ? Math.floor(canvas.height * 0.12) : 0;
      const maxY = isSnow ? canvas.height : Math.floor(canvas.height * 0.75);

      // Find global vertical bounding box to crop empty top/bottom space
      // This prevents tiny pandas if DALL-E adds huge empty margins!
      let globalMinY = canvas.height;
      let globalMaxY = 0;
      for (let x = 0; x < canvas.width; x++) {
        for (let y = minY; y < maxY; y++) {
          if (data[(y * canvas.width + x) * 4 + 3] > 128) {
            if (y < globalMinY) globalMinY = y;
            if (y > globalMaxY) globalMaxY = y;
          }
        }
      }
      if (globalMinY > globalMaxY) {
        globalMinY = 0;
        globalMaxY = canvas.height - 1; // Fallback if completely empty
      }

      // --- 2D Smart Slicing Algorithm ---
      const boxes = [];
      let inCol = false;
      let startX = 0;
      let consecutiveEmptyCols = 0;

      for (let x = 0; x < canvas.width; x++) {
        let colPixelCount = 0;
        for (let y = minY; y < maxY; y++) {
          if (data[(y * canvas.width + x) * 4 + 3] > 128) {
            colPixelCount++;
          }
        }
        let colHasPixel = colPixelCount > 5; // Noise immunity

        if (colHasPixel) {
          consecutiveEmptyCols = 0;
          if (!inCol) { inCol = true; startX = x; }
        } else {
          consecutiveEmptyCols++;
          if ((consecutiveEmptyCols > 5 && inCol) || (x === canvas.width - 1 && inCol)) {
            inCol = false;
            const endX = (x === canvas.width - 1 && colHasPixel) ? x : x - consecutiveEmptyCols;
            
            // Find rows within this column
            let inRow = false;
            let startY = 0;
            let consecutiveEmptyRows = 0;
            
            for (let y = minY; y < maxY; y++) {
              let rowPixelCount = 0;
              for (let cx = startX; cx <= endX; cx++) {
                if (data[(y * canvas.width + cx) * 4 + 3] > 128) {
                  rowPixelCount++;
                }
              }
              let rowHasPixel = rowPixelCount > 5; // Noise immunity
              
              if (rowHasPixel) {
                consecutiveEmptyRows = 0;
                if (!inRow) { inRow = true; startY = y; }
              } else {
                consecutiveEmptyRows++;
                if ((consecutiveEmptyRows > 5 && inRow) || (y === maxY - 1 && inRow)) {
                  inRow = false;
                  const endY = (y === maxY - 1 && rowHasPixel) ? y : y - consecutiveEmptyRows;
                  const minSize = isSnow ? 40 : 10;
                  if (endX - startX > minSize && endY - startY > minSize) {
                    boxes.push({ startX, endX, startY, endY });
                  }
                }
              }
            }
          }
        }
      }

      // Sort boxes: Top-to-Bottom, then Left-to-Right
      boxes.sort((a, b) => {
        if (Math.abs(a.startY - b.startY) < 50) {
          return a.startX - b.startX; // Same row, sort left-to-right
        }
        return a.startY - b.startY; // Sort top-to-bottom
      });

      // Find max height to normalize scale and prevent vertical jitter
      let maxH = 0;
      for (const b of boxes) {
        const h = b.endY - b.startY + 1;
        if (h > maxH) maxH = h;
      }

      const frames = [];
      for (const b of boxes) {
        const w = b.endX - b.startX + 1;
        const h = b.endY - b.startY + 1;
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = w;
        tempCanvas.height = maxH; // Anchor all to the same height!
        const tCtx = tempCanvas.getContext("2d");
        
        // Draw anchored to bottom
        tCtx.drawImage(
          canvas,
          b.startX, b.startY, w, h,
          0, maxH - h, w, h
        );
        frames.push(tempCanvas.toDataURL("image/png"));
      }

      if (frames.length > 0 && frames.length < expectedFrames && frames.length >= expectedFrames / 2) {
        console.warn(`Smart slicing found ${frames.length} frames, expected ${expectedFrames} for ${src}. Padding with last frame to avoid catastrophic fallback.`);
        const lastFrame = frames[frames.length - 1];
        while (frames.length < expectedFrames) {
          frames.push(lastFrame);
        }
      }

      if (frames.length < expectedFrames) {
        console.warn(`Smart slicing failed completely for ${src} (found ${frames.length}). Falling back to even mathematical slicing.`);
        frames.length = 0; // clear partial frames
        const sliceWidth = Math.floor(canvas.width / expectedFrames);
        const croppedHeight = globalMaxY - globalMinY + 1;

        for (let i = 0; i < expectedFrames; i++) {
          const tempCanvas = document.createElement("canvas");
          tempCanvas.width = sliceWidth;
          tempCanvas.height = croppedHeight;
          const tCtx = tempCanvas.getContext("2d");
          tCtx.drawImage(
            canvas,
            i * sliceWidth, globalMinY, sliceWidth, croppedHeight,
            0, 0, sliceWidth, croppedHeight
          );
          frames.push(tempCanvas.toDataURL("image/png"));
        }
      }

      for (let i = 0; i < expectedFrames; i++) {
        // Fallback to the last available frame if we run out of sliced frames
        const frameData = frames[i] || frames[frames.length - 1] || frames[0];
        if (frameData) {
          document.documentElement.style.setProperty(`--panda-frame-${startIndex + i}`, `url(${frameData})`);
        }
      }

      console.log(`Spritesheet ${src} sliced into ${frames.length} frames.`);
      resolve();
    };

    img.onerror = (e) => {
      console.warn(`Could not load ${src}. You may need to copy it first.`, e);
      resolve();
    };
  });
}

export async function extractPandaSprites() {
  await processSheet(pandaImgSrc, 1, 5);
  await processSheet(pandaImgSrc2, 6, 5);
  await processSheet(pandaEggSrc, 11, 7); // Frames 11-17 for the egg
  await processSheet(pandaEatingSrc, 18, 5); // Frames 18-22 for eating
  await processSheet(pandaHungrySrc, 28, 2); // Frames 28-29 for hungry
  await processSheet(pandaPoopingSrc, 30, 5); // Frames 30-34 for pooping
  await processSheet(pandaCelebrateSrc, 38, 4); // Frames 38-41 for celebrating
  await processSheet(pandaSleepSrc, 42, 4); // Frames 42-45 for sleeping
  await processSheet(pandaDeadSrc, 46, 3); // Frames 46-48 for dead
  await processSheet(pandaUmbrellaSrc, 49, 5); // Frames 49-53 for umbrella
  await processSheet(pandaSnowSrc, 54, 5); // Frames 54-58 for snow
  console.log("All panda frames processed.");
}

export async function extractAccessories() {
  await processAccessory(cowboyHatSrc, "--accessory-hat");
  await processAccessory(sunglassesSrc, "--accessory-sunglasses");
  console.log("All accessories processed.");
}
