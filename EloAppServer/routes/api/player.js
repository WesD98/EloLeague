import express from "express";
import * as playerController from "../../controllers/playerController.js";

export const router = express.Router();

router.route("/").post(playerController.createNewPlayer);
