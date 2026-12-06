class Checklist {

    constructor (title, description, tasks) {

        this.title = title;
        this.description = description;
        this.tasks = tasks;
        this._id = crypto.randomUUID();

    }

    get id () {

        return this._id;

    }

}