import { openApp } from "./page-ui/app-drawing.js";
import { User } from "./objects/user.js";
import { Note } from "./objects/notes.js";

let myUser = new User ("jsphthrn", "José Yáñez", "jlyp_sn@protonmail.com"); // line for testing purposes.

myUser.addNotes(new Note ("Memos", "Random wording"));
myUser.addNotes(new Note ("To review later", "HRETM (High Resolution Electronic Transmission Microscopy."));





openApp(myUser);

