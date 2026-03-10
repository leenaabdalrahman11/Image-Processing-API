import supertest from "supertest";
import app from "../index";
import { processImage } from "../utilities/imageProcessor";

const request = supertest(app);

describe("Image Processing Utility", () => {
  it("should resize image successfully", async () => {
    const result = await processImage("testImage.jpg", 200, 200);
    expect(result).toBeDefined();
  });
});

describe("Image API Endpoint", () => {
  it("should return 400 if no params provided", async () => {
    const response = await request.get("/api/images");
    expect(response.status).toBe(400);
  });

  it("should return 400 if width is not a number", async () => {
    const response = await request.get(
      "/api/images?filename=testImage.jpg&width=abc&height=200",
    );
    expect(response.status).toBe(400);
  });

  it("should return 400 if height is 0", async () => {
    const response = await request.get(
      "/api/images?filename=testImage.jpg&width=200&height=0",
    );
    expect(response.status).toBe(400);
  });

  it("should return 404 if image not found", async () => {
    const response = await request.get(
      "/api/images?filename=notFound.jpg&width=200&height=200",
    );
    expect(response.status).toBe(404);
  });

  it("should return 200 with valid params", async () => {
    const response = await request.get(
      "/api/images?filename=testImage.jpg&width=200&height=200",
    );
    expect(response.status).toBe(200);
  });
  describe("Image Processing Utility", () => {
    it("should resize image successfully", async () => {
      const result = await processImage("testImage.jpg", 200, 200);
      expect(result).toBeDefined();
    });

    it("should throw error if image does not exist", async () => {
      await expectAsync(processImage("notFound.jpg", 200, 200)).toBeRejected();
    });
  });
});
