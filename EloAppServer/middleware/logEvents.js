import { format } from "date-fns";
import fs, { promises as fsPromises } from "fs";
import path from "path";
import { v7 as uuid } from "uuid";

const __dirname = import.meta.dirname;

/**
 *
 * @param {string} message Message to be written to the log file
 * @param {string} logFile file name and extension to be written to the logs folder
 */
export const logEvents = async (message, logFile) => {
    const dateTime = `${format(new Date(), "yyymmdd\tHH:mm:ss")}`;
    const logItem = `${dateTime}\t${uuid()}\t${message}\n`;
    console.log(logItem);

    try {
        const logsDir = path.join(__dirname, "..", "logs");
        if (!fs.existsSync(logsDir)) {
            await fsPromises.mkdir(logsDir);
        }
        await fsPromises.appendFile(path.join(logsDir, logFile), logItem);
    } catch (err) {
        console.error(err);
    }
};

export const logger = async (req, res, next) => {
    logEvents(`${req.method}\t${req.headers.origin}\t${req.url}`, "reqLog.txt");
    console.log(`${req.method}\t${req.path}`);
    next();
};
