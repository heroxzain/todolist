import Todo from './todo.js';

export default class List {
  constructor(name) {
    this.name = name;
    this.todos = [];
  }

  addTodo(title, description, dueDate, priority) {
    const newTodo = new Todo(title, description, dueDate, priority);
    this.todos.push(newTodo);
  }

  removeTodo(index) {
    this.todos.splice(index, 1);
  }

  renameList(newName) {
    this.name = newName;
  }

  getTodos() {
    return this.todos;
  }
}