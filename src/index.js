import "./styles.css"
import DOM from './display.js';
import Projects from './app.js';

const projects = new Projects();

// --- LOCAL STORAGE LOGIC ---
function saveToStorage() {
    localStorage.setItem("todoAppData", JSON.stringify(projects.getLists()));
}

function loadFromStorage() {
    const storedData = localStorage.getItem("todoAppData");
    
    if (storedData) {
        const parsedData = JSON.parse(storedData);
        // Rebuild the class instances
        parsedData.forEach(listData => {
            projects.createNewList(listData.name);
            const currentList = projects.lists[projects.lists.length - 1];
            
            listData.todos.forEach(todoData => {
                currentList.addTodo(todoData.title, todoData.description, todoData.dueDate, todoData.priority);
                // Manually restore the ID and completion status
                const newlyAddedTodo = currentList.todos[currentList.todos.length - 1];
                newlyAddedTodo.id = todoData.id;
                newlyAddedTodo.completed = todoData.completed;
            });
        });
    } else {
        // First time user setup
        projects.createNewList("Default");
        let lists = projects.getLists();
        lists[0].addTodo("Welcome!", "Double-click tasks to edit them.", "", "high");
    }
}

// Create a helper function to render and save everything at once
function updateScreen() {
    DOM.displaySidebar(projects.getLists());
    DOM.displayMain(projects.getLists());
    saveToStorage(); // Save every time the screen updates!
}

// Initialize the app
loadFromStorage();
updateScreen();

// --- MODAL & FORM LOGIC ---
const modal = document.querySelector("#todo-modal");
const form = document.querySelector("#todo-form");
const cancelBtn = document.querySelector("#cancel-btn");

let currentActiveProjectIndex = null;
let currentEditingTodo = null; 

// Handle opening the modal for a NEW task
document.addEventListener("openModal", (e) => {
    currentActiveProjectIndex = e.detail.projectIndex;
    currentEditingTodo = null; 
    form.reset();
    document.querySelector("#todo-modal h2").textContent = "New Task";
    modal.showModal();
});

// Handle opening the modal to EDIT an existing task
document.addEventListener("editTodo", (e) => {
    currentEditingTodo = e.detail.todo;
    const details = currentEditingTodo.getDetails();
    
    // Populate the form with existing data
    document.querySelector("#todo-title").value = details.title;
    document.querySelector("#todo-desc").value = details.description;
    document.querySelector("#todo-date").value = details.dueDate;
    document.querySelector("#todo-priority").value = details.priority;
    
    document.querySelector("#todo-modal h2").textContent = "Edit Task";
    modal.showModal();
});

cancelBtn.addEventListener("click", () => {
    modal.close();
});

// Handle Saving (Both New and Edited tasks)
form.addEventListener("submit", (e) => {
    e.preventDefault(); 
    
    const title = document.querySelector("#todo-title").value;
    const desc = document.querySelector("#todo-desc").value;
    const date = document.querySelector("#todo-date").value;
    const priority = document.querySelector("#todo-priority").value;

    if (currentEditingTodo) {
        currentEditingTodo.updateDetails(title, desc, date, priority);
    } else {
        let lists = projects.getLists();
        lists[currentActiveProjectIndex].addTodo(title, desc, date, priority);
    }

    updateScreen();
    modal.close();
});

// --- PROJECT EVENT LISTENERS ---
const addProjectBtn = document.querySelector("#add-project");
addProjectBtn.addEventListener("click", () => {
    const name = prompt("Project name:");
    if (!name) return;
    projects.createNewList(name);
    updateScreen(); 
});

document.addEventListener("renameProject", (e) => {
    const { projectIndex, newName } = e.detail;
    projects.renameList(projectIndex, newName);
    updateScreen();
});

document.addEventListener("deleteProject", (e) => {
    const index = e.detail.projectIndex;
    if (confirm("Are you sure you want to delete this project?")) {
        projects.deleteList(index);
        updateScreen();
    }
});

document.addEventListener("deleteTodo", (e) => {
    const { projectIndex, todoIndex } = e.detail;
    let lists = projects.getLists();
    lists[projectIndex].removeTodo(todoIndex); 
    updateScreen();
});

document.addEventListener("saveData", () => {
    saveToStorage();
});