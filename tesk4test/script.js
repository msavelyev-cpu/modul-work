class Task {
    constructor(id, text) {
        this.id = id;
        this.text = text;
        this.done = false;
    }

    toggle() {
        this.done = !this.done;
    }
}
class TodoList {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    add(text) {
        const task = new Task(this.nextId++, text);
        this.tasks.push(task);
    }

    remove(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
    }

    getActive() {
        return this.tasks.filter(task => !task.done);
    }
}

const todo = new TodoList();

const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

function render() {
    list.innerHTML = "";

    todo.tasks.forEach(task => {
        const li = document.createElement("li");

        li.textContent = task.text;
        li.dataset.id = task.id;

        if (task.done) {
            li.style.textDecoration = "line-through";
        }

        list.appendChild(li);
    });
}

button.addEventListener("click", () => {
    if (input.value === "") return;

    todo.add(input.value);

    input.value = "";

    render();
});