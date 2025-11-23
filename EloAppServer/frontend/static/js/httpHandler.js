import { Observable } from "./Observable.js";

const BASE_URL = "http://localhost:3500";
const SMASH_GG_URL = "https://api.start.gg/gql/alpha";

let accessToken = "";
const smashGGAccessToken = "Bearer 616c58b5f3f970f4b978f2754a26aa28";

// const accessToken$ = new Observable();
const employees$ = new Observable();

function getBearerToken() {
    return "Bearer " + accessToken;
}

function setAccessToken(token) {
    accessToken = token;
    // accessToken$.notify(accessToken);
}

/**
 *
 * @param {string} url
 * @param {RequestInit} options
 */
async function sendRequest(url, options) {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        return await response.json();
        // console.log(httpHandler.getAccessToken());
    } catch (error) {
        throw new Error(error.message);
    }
}

/**
 *
 * @param {string} username
 * @param {string} password
 */
const login = async (username, password) => {
    const url = BASE_URL + "/auth";
    const userLogin = { user: username, pwd: password };
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(userLogin),
    };

    const resMessage = await sendRequest(url, options);
    setAccessToken(resMessage.accessToken);
    getEmployees();
};

const getEmployees = async () => {
    const url = BASE_URL + "/employees";
    const options = {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: getBearerToken(),
        },
    };

    const resMessage = await sendRequest(url, options);
    employees$.notify(resMessage);
};

const graphQLRequest = () => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: smashGGAccessToken,
        },
        body: JSON.stringify({
            query: graphQLQuery,
            variables: graphQLVariables,
        }),
    };

    return sendRequest(SMASH_GG_URL, options);
};

const graphQLQuery = `query TournamentsByCountry($cCode: String!, $perPage: Int!) {
  tournaments(query: {
    perPage: $perPage
    filter: {
      countryCode: $cCode
    }
  }) {
    nodes {
      id
      name
      countryCode
    }
  }
}`;

const graphQLVariables = {
    cCode: "JP",
    perPage: 4,
};

export default {
    // accessToken$,
    employees$,
    login,
    graphQLRequest,
};
