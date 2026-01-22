import { Project } from "./project";

export const projectList = [];

export function createNewProject(title) {
    projectList.forEach(project => {
        project.active = false;
    });

    const newProject = new Project(title);
    console.log(newProject);
    projectList.push(newProject);
    
    console.log(projectList);
    return newProject;
}


