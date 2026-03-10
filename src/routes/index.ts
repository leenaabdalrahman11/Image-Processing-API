import express from "express";
import imageRoutes from "./api/images";

const routes = express.Router();

routes.use("/images", imageRoutes);

export default routes;
