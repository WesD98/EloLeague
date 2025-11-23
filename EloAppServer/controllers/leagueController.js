import { db } from "../businessLogic/databaseManager.js";
import { mapSnakeToCamel } from "../businessLogic/mapping.js";

export const getLeagues = async (req, res) => {
    try {
        // This is more performant for the server than mapSnakeToCamel, but a pain to do manually
        // const leagues = await db.any(
        //     'SELECT league_id AS "leagueID", name AS name, game_name AS "gameName" FROM league',
        // );
        const leagues = await db.any(
            "SELECT league_id, name, game_name FROM league",
        );

        res.json(mapSnakeToCamel(leagues));
    } catch (error) {
        console.log(error);
        res.sendStatus(400);
    }
};

export const createLeague = async (req, res) => {
    try {
        await db.none(
            "INSERT INTO league(league_id, name, game_name) VALUES(gen_random_uuid(), $/name/, $/gameName/)",
            { name: req.body.name, gameName: req.body.gameName },
        );
        res.sendStatus(201);
    } catch (error) {
        res.status(500).send(error);
    }
};

export const getSelectedLeague = async (req, res) => {
    try {
        const league = await db.oneOrNone(
            `SELECT
                league.league_id,
                league.name,
                league.game_name
            FROM league
                JOIN user_account
                    ON user_account.loaded_league_id = league.league_id
            WHERE user_account.username = $/username/`,
            { username: req.params.username },
        );

        res.json(mapSnakeToCamel(league));
    } catch (error) {
        res.status(500).send(error);
    }
};

export const setSelectedLeague = async (req, res) => {
    try {
        await db.none(
            `UPDATE user_account SET loaded_league_id = $/leagueId/ WHERE username = $/username/`,
            { leagueId: req.body.leagueId, username: req.body.username },
        );
        res.json();
    } catch (error) {
        res.status(500).send(error);
    }
};

export const getEvents = async (req, res) => {
    try {
        const events = await db.any(
            "SELECT event_id, league_id, name, closed, start_timestamp, end_timestamp FROM event WHERE league_id = $/leagueId/",
            { leagueId: req.params.leagueId },
        );

        res.json(mapSnakeToCamel(events));
    } catch (error) {
        console.log(error);
        res.sendStatus(400);
    }
};

export const createEvent = async (req, res) => {
    try {
        await db.none(
            "INSERT INTO event(event_id, league_id, name, closed, start_timestamp, end_timestamp) VALUES(gen_random_uuid(), $/leagueId/, $/name/, B'0', current_timestamp, NULL)",
            {
                leagueId: req.params.leagueId,
                name: req.body.name,
            },
        );
        res.sendStatus(201);
    } catch (error) {
        res.status(500).send(error);
    }
};
