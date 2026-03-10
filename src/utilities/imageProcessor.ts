import sharp from "sharp";
import path from "path";
import { promises as fsPromises } from "fs";

const inputDir = path.resolve("./images/full");
const outputDir = path.resolve("./images/thumb");

export const processImage = async (
  filename: string,
  width: number,
  height: number,
): Promise<string> => {
  const inputPath = path.join(inputDir, filename);
  const outputPath = path.join(outputDir, `${filename}-${width}x${height}.jpg`);

  try {
    await fsPromises.access(outputPath);
    return outputPath;
  } catch {
    await sharp(inputPath).resize(width, height).toFile(outputPath);
    return outputPath;
  }
};
