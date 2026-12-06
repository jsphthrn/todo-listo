import Checklist from "./checklist.js";

class Project extends Checklist {

    constructor (title, description, tasks, deadline, owner, deputy, rights) {

        super (title, description, tasks);
        this.deadline = deadline; // date
        this.owner = owner; // string
        this.deputy = deputy; // string
        this.rights = rights; // array or structure with users

    }


}