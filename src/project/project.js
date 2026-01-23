export class Project {
    constructor(title) {
        this.title = title;
        this.id = crypto.randomUUID();
        this.todos = [];
    }
}