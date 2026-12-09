export function sectionElementCreator (section, sectionContainer, elementClass, elementId, elementText, icon = null ) {

    const elementContainer = document.createElement("div");
    elementContainer.setAttribute("class", "element-container");
    
    if (icon !== null) {

        const elementIcon = document.createElement("img");
        elementIcon.setAttribute("class", sectionContainer.getAttribute("id") + "-element-icon"),
        elementIcon.setAttribute("id", elementId + "-icon");
        // still need to implement images.

        elementContainer.appendChild(elementIcon);

    } 

    const element = document.createElement("div");
    element.setAttribute("class", elementClass + "-" + sectionContainer.getAttribute("id"));
    element.setAttribute("id", elementId + "-" + sectionContainer);
    element.textContent = elementText;

    elementContainer.appendChild(element)

    section.appendChild(elementContainer);

}

/*
export function sectionCreator (sectionContainer, sectionId = null) {

    const section = document.createElement("div");
    section.setAttribute("class", sectionContainer.getAttribute("id") + "-section");

    if (sectionId !== null) {

        section.setAttribute("id", sectionId);

    }

    return section;

}
*/