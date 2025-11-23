export class Observable {
    currentValue;

    constructor(initialValue) {
        this.currentValue = initialValue;
        this.observers = [];
    }

    /**
     *
     * @param {() => void} observer
     * @param {boolean} sendCurrentValue
     */
    subscribe(observer, sendCurrentValue) {
        this.observers.push(observer);
        if (sendCurrentValue) observer(this.currentValue);
    }

    unsubscribe(observer) {
        this.observers = this.observers.filter((obs) => obs !== observer);
    }

    clearObservers() {
        this.observers = [];
    }

    notify(data) {
        this.currentValue = data;

        const promises = this.observers.map((observer) => {
            return new Promise((resolve) => {
                observer(this.currentValue);
                resolve();
            });
        });

        return Promise.all(promises);
    }
}
