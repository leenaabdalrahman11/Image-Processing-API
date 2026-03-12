import express, { Request, Response } from "express";
import { processImage } from "../../utilities/imageProcessor";
import fs from "fs";
import path from "path";

const images = express.Router();

images.get("/", async (req: Request, res: Response): Promise<void> => {
  const filename = req.query.filename as string;
  const width = parseInt(req.query.width as string);
  const height = parseInt(req.query.height as string);

  if (!filename || !width || !height) {
     res
      .status(400)
      .json({ error: "please provide filename , width and height" });
      return;
  }

  if (isNaN(width) || isNaN(height)) {
     res.status(400).json({ error: "width and height must be numbers" });
     return;
  }

  if (width <= 0 || height <= 0) {
    res.status(400).json({ error: "width and height must be positive" });
    return;
  }

  const inputPath = path.resolve("./images/full", filename);
  if (!fs.existsSync(inputPath)) {
     res.status(404).json({ error: "image not found" });
     return;
  }

  try {
    const outputPath = await processImage(filename, width, height);
    res.sendFile(outputPath);
  } catch {
    res.status(500).json({ error: "something went wrong" });
  }
});

export default images;
