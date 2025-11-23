import pgPromise from "pg-promise";
const pgp = pgPromise();
export const db = pgp("postgres://WesD9:AW5T3ars@localhost:5432/EloApp1");

// export const execQuery = (query, values, success, error) => {
//     db.any(query, values).then(success).catch(error);
// };
