import httpHandler from "./httpHandler.js";
import Dashboard from "./views/Dashboard.js";
import Events from "./views/Events.js";
import Posts from "./views/Posts.js";
import PostView from "./views/PostView.js";
/**
 * @param {string} pathname
 * @returns matching route, null if not found
 */
export function getRouteMatch(pathname) {
    const routes = [
        { path: "/", view: Dashboard },
        { path: "/posts", view: Posts, dependencies: [httpHandler] },
        { path: "/posts/:id", view: PostView },
        { path: "/events", view: Events },
    ];

    const potentialMatches = routes.map((route) => {
        return {
            route,
            result: pathname.match(pathToRegex(route.path)),
        };
    });

    return potentialMatches.find(
        (potentialMatch) => potentialMatch.result !== null,
    );
}

const pathToRegex = (path) =>
    new RegExp("^" + path.replace(/\//g, "\\/").replace(/:\w+/g, "(.+)") + "$");
