import AbstractView from "./AbstractView.js";

export default class extends AbstractView {
    constructor(params) {
        super(params);
        this.setTitle("Events");
    }

    async getHtml() {
        // I need to figure out the schema for event participants
        return `
            <div>
                <h2>Participants</h2>
                <button>Add Participant</button>
            </div>
            <ul>
                <li>Fill in participant list (clickable to sets played)</li>
            </ul>

            <div>
                <h2>Sets Completed</h2>
                <button>Add Completed Set</button>
            </div>
            <ul>
                <li>Fill in table with set information. Here we can put +- MMR for each player</li>
            </ul>
        `;
    }
}
