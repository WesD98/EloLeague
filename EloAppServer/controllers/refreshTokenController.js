import users from "../model/users.json" with { type: "json" };
import jwt from "jsonwebtoken";
(await import("dotenv")).config();

const usersDB = {
    users: users,
    setUsers: function (data) {
        this.users = data;
    },
};

export const handleRefreshToken = (req, res) => {
    const cookies = req.cookies;
    if (!cookies?.jwt) return res.sendStatus(401);
    console.log(cookies.jwt);
    const refreshToken = cookies.jwt;

    const foundUser = usersDB.users.find(
        (u) => u.refreshToken === refreshToken,
    );
    if (!foundUser) return res.sendStatus(401); // Unauthorized

    // Evaluate jwt
    jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET,
        (err, decoded) => {
            if (err || decoded.username !== foundUser.username)
                return res.sendStatus(403);
            const accessToken = jwt.sign(
                { username: decoded.username },
                process.env.ACCESS_TOKEN_SECRET,
                { expiresIn: "30s" },
            );
            return res.json({ accessToken });
        },
    );
};
