import users from "../model/users.json" with { type: "json" };
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { promises as fsPromises } from "fs";
import path from "path";
(await import("dotenv")).config();

const __dirname = import.meta.dirname;
const usersDB = {
    users: users,
    setUsers: function (data) {
        this.users = data;
    },
};

export const handleLogin = async (req, res) => {
    const { user, pwd } = req.body;
    if (!user || !pwd)
        return res
            .status(400)
            .json({ message: "Username and password are required." });
    const foundUser = usersDB.users.find((u) => u.username === user);
    if (!foundUser) return res.sendStatus(401); // Unauthorized
    // evaluate passwords
    const match = await bcrypt.compare(pwd, foundUser.password);
    if (match) {
        const accessToken = jwt.sign(
            { username: foundUser.username },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "30s" },
        );
        const refreshToken = jwt.sign(
            { username: foundUser.username },
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: "1d" },
        );
        // Saving refreshToken for current user
        const otherUsers = usersDB.users.filter(
            (u) => u.username !== foundUser.username,
        );
        const currentUser = { ...foundUser, refreshToken };
        usersDB.setUsers([...otherUsers, currentUser]);
        await fsPromises.writeFile(
            path.join(__dirname, "..", "model", "users.json"),
            JSON.stringify(usersDB.users),
        );
        // might run into some issues w/o secure: true. This is required for cookies in CORS
        // but it also requires https.
        res.cookie("jwt", refreshToken, {
            httpOnly: true,
            sameSite: "None",
            maxAge: 24 * 60 * 60 * 1000,
        });
        return res.json({ accessToken });
    } else {
        res.sendStatus(401);
    }
};
