import Note from "./notes.js";

class Todo extends Note {

    constructor (title, description, dueDate, priority, status) {

        super (title, description);

        this.dueDate = dueDate;
        this.priority = priority;
        this.status = status;

    }

    


}