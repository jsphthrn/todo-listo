import { Checklist } from "./checklist.js";

export class Project extends Checklist {

    constructor (title, description, tasks, deadline, deputy, rights) {

        super (title, description, tasks);
        this.deadline = deadline; // date
        this.deputy = deputy; // string
        this.rights = rights; // array or structure with users

    }

}