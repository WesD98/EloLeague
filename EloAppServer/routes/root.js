import express from "express";
import * as path from "path";
import { getRouteMatch } from "../frontend/static/js/sharedFunctions.js";

export const router = express.Router();
const __dirname = import.meta.dirname;

router.get("*", (req, res, next) => {
    // If path doesn't exist in front end, continue through backend routes
    if (!getRouteMatch(req.path)) {
        return next();
    }

    res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});
