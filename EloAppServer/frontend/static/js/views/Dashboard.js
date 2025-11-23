import AbstractView from "./AbstractView.js";

export default class extends AbstractView {
    createLeagueButtonID = "createLeagueButton";
    constructor(params) {
        super(params);
        this.setTitle("Dashboard");
        let num1;
        console.log(typeof num1);

        document
            .getElementById(createLeagueButton)
            .addEventListener("click", () => {
                console.log("button clicked");
            });
    }

    async getHtml() {
        // List of leagues should be a dropdown
        return `
            <div>Dropdown of Leagues placeholder</div>
            <button id="${this.createLeagueButtonID}">Create New League</button>

            <div>
                <h2>Events</h2>
                <button>Import Event</button>
            </div>
            <ul>
                <li>Fill in available events (clickable)</li>
            </ul>

            <div>
                <h2>Players</h2>
                <button>Add Player</button>
            </div>
            <ul>
                <li>Fill in player list (clickable) (maybe make into a grid)</li>
            </ul>
        `;
    }
}
