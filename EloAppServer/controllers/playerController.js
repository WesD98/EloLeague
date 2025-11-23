import { db } from "../businessLogic/databaseManager.js";

export const createNewPlayer = (req, res) => {
    db.none(
        "INSERT INTO player(player_id, name, mmr) VALUES(gen_random_uuid(), 'Wes', 1000)",
    )
        .then(() => {
            res.sendStatus(201);
        })
        .catch((error) => {
            res.sendStatus(400);
        });
};
