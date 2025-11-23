import httpHandler from "./httpHandler.js";
import { getRouteMatch } from "./sharedFunctions.js";

let activeComponent;

const router = async () => {
    let match = getRouteMatch(location.pathname);
    /* Route not found - return first route OR a specific "not-found" route */
    if (!match) {
        throw new Error(
            `Path ${location.pathname} not found. Server should return a 404 page.`,
        );
    }

    // httpHandler.employees$.clearObservers();
    const component = match.route.view;

    // I may want to compare routes in the future instead.
    if (component === activeComponent?.type) {
        return;
    }
    // Dispose of existing component
    activeComponent?.instance.dispose();

    // Instantiate routed component
    let componentObj;
    if (!!match.route.dependencies) {
        componentObj = new component(
            getParams(match),
            ...match.route.dependencies,
        );
    } else {
        componentObj = new component(getParams(match));
    }
    activeComponent = { instance: componentObj, type: component };

    document.querySelector("#app").innerHTML = await componentObj.getHtml();
};

const navigateTo = (url) => {
    history.pushState(null, null, url);
    router();
};

const getParams = (match) => {
    const values = match.result.slice(1);
    const keys = Array.from(match.route.path.matchAll(/:(\w+)/g)).map(
        (result) => {
            console.log(result);
            return result[1];
        },
    );

    return Object.fromEntries(
        keys.map((key, i) => {
            return [key, values[i]];
        }),
    );
};

window.addEventListener("popstate", router);

document.addEventListener("DOMContentLoaded", async () => {
    document.body.addEventListener("click", (e) => {
        if (e.target.matches("[data-link]")) {
            e.preventDefault();
            navigateTo(e.target.href);
        }
    });

    /* Document has loaded -  run the router! */
    router();

    httpHandler.login("user1", "password1");
    // httpHandler.graphQLRequest().then((value) => {
    //     console.log(value);
    // });
    console.log(await httpHandler.graphQLRequest());
});
