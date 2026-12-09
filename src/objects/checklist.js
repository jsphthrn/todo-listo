export class Checklist {

    constructor (title, description, tasks) {

        this.title = title;  // string
        this.description = description; // string
        this.tasks = tasks; // array with task title and ID
        this._id = crypto.randomUUID(); 

    }

    get id () {

        return this._id;

    }

}