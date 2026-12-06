export class Note {

    constructor (title, description) {

        this.title = title;
        this.description = description;
        this._id = crypto.randomUUID();

    }

    get id () {

        return this._id;

    }

    

}