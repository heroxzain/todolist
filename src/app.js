import List from './list.js';

export default class Projects {
  constructor() {
    this.lists = [];
  }

  createNewList(listName) {
    this.lists.push(new List(listName));
  }

  deleteList(index) {
    this.lists.splice(index, 1);
  }

  renameList(index, newName) {
    this.lists[index].renameList(newName);
  }

  getLists() {
    return this.lists;
  }
}