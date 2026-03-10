import express from "express";
import { processImage } from "../../utilities/imageProcessor";
import fs from "fs";
import path from "path";

const images = express.Router();

images.get("/", async (req, res) => {
  const filename = req.query.filename as string;
  const width = parseInt(req.query.width as string);
  const height = parseInt(req.query.height as string);

  if (!filename || !width || !height) {
    return res
      .status(400)
      .json({ error: "please provide filename , width and height" });
  }

  if (isNaN(width) || isNaN(height)) {
    return res.status(400).json({ error: "width and height must be numbers" });
  }

  if (width <= 0 || height <= 0) {
    return res.status(400).json({ error: "width and height must be positive" });
  }

  const inputPath = path.resolve("./images/full", filename);
  if (!fs.existsSync(inputPath)) {
    return res.status(404).json({ error: "image not found" });
  }

  try {
    const outputPath = await processImage(filename, width, height);
    res.sendFile(outputPath);
  } catch {
    res.status(500).json({ error: "something went wrong" });
  }
});

export default images;
