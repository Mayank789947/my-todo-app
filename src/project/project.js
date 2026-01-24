import { Task } from "../todos/task";

export class Project {
    constructor(title, id = crypto.randomUUID()) {
        this.id = id;
        this.title = title;
        this.todos = [];
    }

    static fromStorage(projectData) {
        const project = new Project(projectData.title, projectData.id);

        project.todos = projectData.todos.map(todo =>
            Task.fromStorage(todo)
        );

        return project;
    }
}
