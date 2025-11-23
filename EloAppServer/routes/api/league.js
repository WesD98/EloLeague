import express from "express";
import * as leagueController from "../../controllers/leagueController.js";

export const router = express.Router();

router
    .route("/")
    .get(leagueController.getLeagues)
    .post(leagueController.createLeague);

router.route("/selected-league").post(leagueController.setSelectedLeague);

router
    .route("/selected-league/:username")
    .get(leagueController.getSelectedLeague);

router
    .route("/event/:leagueId")
    .get(leagueController.getEvents)
    .post(leagueController.createEvent);
