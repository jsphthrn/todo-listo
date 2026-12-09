import { openApp } from "./page-ui/app-drawing.js";
import { User } from "./objects/user.js";
import { Note } from "./objects/notes.js";
import { Project } from "./objects/project.js";

let myUser = new User ("jsphthrn", "José Yáñez", "jlyp_sn@protonmail.com"); // line for testing purposes.

myUser.addNotes(new Note ("Memos", "Random wording"));
myUser.addNotes(new Note ("To review later", "HRETM (High Resolution Electronic Transmission Microscopy."));

myUser.addProject(new Project("Test Project 1", "Test Project", null, null, null, null));
myUser.addProject(new Project("Test Project 2", "Test Project", null, null, null, null));



openApp(myUser);

