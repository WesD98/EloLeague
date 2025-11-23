import { promises as fsPromises } from "fs";
import path from "path";
import users from "../model/users.json" with { type: "json" };

const __dirname = import.meta.dirname;
const usersDB = {
    users: users,
    setUsers: function (data) {
        this.users = data;
    },
};

export const handleLogout = async (req, res) => {
    // On client, also delete accessToken

    const cookies = req.cookies;
    if (!cookies?.jwt) return res.sendStatus(204); // No Content
    const refreshToken = cookies.jwt;

    // Check if refresh token is in DB
    const foundUser = usersDB.users.find(
        (u) => u.refreshToken === refreshToken,
    );
    if (!foundUser) {
        res.clearCookie("jwt", { httpOnly: true, sameSite: "None" });
        return res.sendStatus(204);
    }

    // Delete refreshToken in DB
    const otherUsers = usersDB.users.filter(
        (u) => u.refreshToken !== refreshToken,
    );
    const currentUser = { ...foundUser, refreshToken: "" };
    usersDB.setUsers([...otherUsers, currentUser]);
    fsPromises.writeFile(
        path.join(__dirname, "..", "model", "users.json"),
        JSON.stringify(usersDB.users),
    );

    res.clearCookie("jwt", { httpOnly: true, sameSite: "None" });
    return res.sendStatus(204);
};
