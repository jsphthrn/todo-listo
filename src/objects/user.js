import { Project } from "./project.js";

export class User {

    constructor (username, name, email) {

        
        this.username = username;
        this.name = name;
        this.email = email;
        this.notes = []; // array with note objects
        this.todos = []; // array with task objects.
        let defaultProject = new Project ("default", "", this.todos, null, null, null);
        this.projects = [defaultProject] // array with project objects.
        this.checklist = [] // array with checklist objects.

    }

    set password (pass) {

        this._password = pass;

    }

    validatePassword (pass) {

        if (this._password === pass) {

            return true;

        } else {

            return false;

        }

    }

    addTask (newTask) {

        this.todos.push(newTask);

    }

    addNotes (newNote) {

        this.notes.push(newNote);

    }

    addChecklist (newChecklist) {

        this.checklist.push(newChecklist);

    }

    addProject (newProject) {

        this.projects.push(newProject);

    }

}