import { projectList } from "./manageProject";

export function setActiveProject(projectId) {

    projectList.forEach(project => {
        if(project.id === projectId) {
            project.active = true;
        } else {
            project.active = false;
        }
    })

}

export function getActiveProject() {
    const activeProject = projectList.find(project => project.active === true);
    return activeProject;
}