import users from "../model/users.json" with { type: "json" };
import { promises as fsPromises } from "fs";
import * as path from "path";
import * as bcrypt from "bcrypt";

const __dirname = import.meta.dirname;
const usersDB = {
    users: users,
    setUsers: function (data) {
        this.users = data;
    },
};

export const handleNewUser = async (req, res) => {
    const { user, pwd } = req.body;
    if (!user || !pwd)
        return res
            .status(400)
            .json({ message: "Username and password are required." });
    // check for duplicate usernames in the db
    const duplicate = usersDB.users.find((person) => person.username === user);
    if (duplicate) return res.sendStatus(409); //Conflict
    try {
        //encrypt the password
        const hashedPwd = await bcrypt.hash(pwd, 10);
        //store the new user
        const newUser = { username: user, password: hashedPwd };
        usersDB.setUsers([...usersDB.users, newUser]);
        await fsPromises.writeFile(
            path.join(__dirname, "..", "model", "users.json"),
            JSON.stringify(usersDB.users),
        );
        console.log(usersDB.users);
        res.status(201).json({ success: `New user ${user} created!` });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
