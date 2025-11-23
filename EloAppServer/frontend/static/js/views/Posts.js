import AbstractView from "./AbstractView.js";

export default class extends AbstractView {
    employees = "";
    employeesDOMId = "employees";

    constructor(params, httpHandler) {
        super(params);
        this.setTitle("Posts");
        this.httpHandler = httpHandler;
        this.httpHandler.employees$.subscribe(this.displayEmployees, true);
    }

    dispose() {
        this.httpHandler.employees$.unsubscribe(this.displayEmployees);
        console.log("Posts dispose");
    }

    async getHtml() {
        return `
            <h1>Posts</h1>
            <p>You are viewing the posts!</p>
            <p id="${this.employeesDOMId}">${JSON.stringify(this.employees) ?? ""}</p>
        `;
    }

    displayEmployees = (employees) => {
        console.log(`display employees: ${employees}`);
        this.employees = employees;
        const tokenElement = document.getElementById(this.employeesDOMId);

        if (!!tokenElement && !!this.employees) {
            tokenElement.innerHTML = JSON.stringify(this.employees);
        }
    };
}
