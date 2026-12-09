import { sectionElementCreator } from "./page-helpers.js";

export function openApp (user) {

    let aux = document.getElementsByTagName("body");
    const root = aux[0];
    root.setAttribute("id", "root");

    // set sections of the page

    const leftPanel = document.createElement("div");
    leftPanel.setAttribute("id", "left-panel"); 

    const appContent = document.createElement("div");
    appContent.setAttribute("id", "app-content");
    appContent.setAttribute("status", "default");

    const footer = document.createElement("div");
    footer.setAttribute("id", "footer");

    root.appendChild(leftPanel);
    root.appendChild(appContent);
    root.appendChild(footer);

    leftBar(user);
    mainPanel (user);
    // footerPanel();

}

function leftBar (user) {

    const root = document.getElementById("left-panel");

    const userInfo = document.createElement("div");
    userInfo.setAttribute("class", "left-panel-section");


    // populate section

    sectionElementCreator(userInfo, root, "header", "username", user.name);
    sectionElementCreator(userInfo, root, "subheader", "alias", user.username);

    /*

    const userNamePanel = document.createElement("div");
    userNamePanel.setAttribute("class", "header-left-panel");
    userNamePanel.setAttribute("id", "username-left-panel");
    userNamePanel.textContent = user.name;

    const userAliasPanel = document.createElement("div");
    userAliasPanel.setAttribute("class", "subheader-left-panel");
    userAliasPanel.setAttribute("id", "alias-left-panel");
    userAliasPanel.textContent = user.username;

    userInfo.appendChild(userNamePanel);
    userInfo.appendChild(userAliasPanel);

    */

    root.appendChild(userInfo);

    // end user info section

    // start task folder panel

    const taskFolders = document.createElement("div");
    taskFolders.setAttribute("class", "left-panel-section");
    
    sectionElementCreator(taskFolders, root, "subheader", "task-header", "Tasks", true);
    sectionElementCreator(taskFolders, root, "button", "add-task-button", "Add new task", true)
    
    /*
    
    const addTaskButton = document.createElement("div");
    addTaskButton.setAttribute("class", "left-panel-section-element");
    // addTaskButton.setAttribute("id","");
    
    const addTaskButtonText = document.createElement("div");
    addTaskButtonText.textContent = "Add task";
    addTaskButtonText.setAttribute("class", "section-element-text");
    addTaskButtonText.setAttribute("id", "add-task-button");

    // const addTaskButtonIcon = document.createElement("div");
    // addTaskButtonIcon.setAttribute("src", icon)

    // addTaskButton.appendChild(addTaskButtonIcon);
    addTaskButton.appendChild(addTaskButtonText);

    taskFolders.appendChild(addTaskButton);

    */

    sectionElementCreator(taskFolders, root, "button", "task-urgent", "Urgent");
    sectionElementCreator(taskFolders, root, "button", "task-today", "Today");
    sectionElementCreator(taskFolders, root, "button", "task-this-week", "This week");
    sectionElementCreator(taskFolders, root, "button", "task-next-week", "Next week")
    
    root.appendChild(taskFolders);    

    // end task folder panel


    // start project section

    const projectList = document.createElement("div");
    projectList.setAttribute("class", "left-panel-section");

    sectionElementCreator(projectList, root, "subheader", "project-header", "Projects", true);
    sectionElementCreator(projectList, root, "button", "create-project", "Create new project", true)

    for (let project of user.projects) {

        if (project.title !== "default") sectionElementCreator(projectList, root, "project-element", project.id, project.title);

    }

    root.appendChild(projectList);

}


function mainPanel() {


}

