import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import path from "path";
import { corsOptions } from "./config/corsOptions.js";
import credentials from "./middleware/credentials.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { logger } from "./middleware/logEvents.js";
import verifyJWT from "./middleware/verifyJWT.js";
import * as routers from "./routes/index.js";

const app = express();
const PORT = process.env.PORT || 3500;
const __dirname = import.meta.dirname;

app.use(logger);

// Handle options credentials check - before CORS!
// and fetch cookies credentials requirement
app.use(credentials);

// Cross Origin Resource Sharing
app.use(cors(corsOptions));

// build-in middleware to handle urlencoded form data
app.use(express.urlencoded({ extended: false }));

// build-in middleware for json
app.use(express.json());

// middleware for cookies
app.use(cookieParser());

// serve static files
app.use("/", express.static(path.join(__dirname, "/public")));

// routes
app.use("/", routers.rootRouter);
app.use("/static", express.static(path.join(__dirname, "frontend", "static")));
app.use("/register", routers.registerRouter);
app.use("/auth", routers.authRouter);
app.use("/refresh", routers.refreshRouter);
app.use("/logout", routers.logoutRouter);

app.use("/employees", verifyJWT, routers.employeesRouter);
app.use("/player", routers.playerRouter);
app.use("/league", routers.leagueRouter);

app.all("*", (req, res) => {
    res.status(404);
    if (req.accepts("html")) {
        res.sendFile("./frontend/404.html", { root: __dirname });
    } else if (req.accepts("json")) {
        res.json({ error: "404 Page Not Found" });
    } else {
        res.type("txt").send("404 Page Not Found");
    }
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
