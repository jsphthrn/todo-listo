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

    root.appendChild(userInfo);

    // end user info section

    // start task folder panel

    const taskFolders = document.createElement("div");
    taskFolders.setAttribute("class", "left-panel-section");

    

}


function mainPanel() {


}

