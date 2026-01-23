import { Project } from "./project";

export const projectList = [];
let activeProjectId = null;

export function createNewProject(title) {
    const newProject = new Project(title);

    projectList.push(newProject);

    // Set newly created project as active
    activeProjectId = newProject.id;

    return newProject;
}


export function setActiveProject(projectId) {
    activeProjectId = projectId;
}

export function getActiveProject() {
    return projectList.find(project => project.id === activeProjectId) || null;
}

export function getActiveProjectId() {
    return activeProjectId;
}
