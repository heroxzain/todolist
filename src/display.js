const main = document.querySelector("main");
const sidebarList = document.querySelector("#project-list");

function displaySidebar(projects) {
    sidebarList.innerHTML = ""; 
    projects.forEach((project, projectIndex) => {
        const listItem = document.createElement("li");
        listItem.classList.add("sidebar-project-item"); 

        const nameSpan = document.createElement("span");
        nameSpan.textContent = project.name;
        nameSpan.style.cursor = "pointer";

        nameSpan.addEventListener("dblclick", () => {
            const newName = prompt("Enter new project name:", project.name);
            if (newName && newName.trim() !== "") {
                document.dispatchEvent(new CustomEvent("renameProject", { 
                    detail: { projectIndex, newName } 
                }));
            }
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.classList.add("delete-btn");
        
        // FEATURE 1: Delete Project Trigger
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            document.dispatchEvent(new CustomEvent("deleteProject", { detail: { projectIndex } }));
        });
        
        listItem.appendChild(nameSpan);
        listItem.appendChild(deleteBtn);
        sidebarList.appendChild(listItem);
    });
}

function displayMain(projects) {
    main.innerHTML = ""; 
    projects.forEach((project, projectIndex) => {
        const listDiv = document.createElement("div");
        listDiv.classList.add("project-card"); 

        const listTitle = document.createElement("h3");
        listTitle.textContent = project.name;

        listTitle.addEventListener("dblclick", () => {
            const newName = prompt("Enter new project name:", project.name);
            if (newName && newName.trim() !== "") {
                document.dispatchEvent(new CustomEvent("renameProject", { 
                    detail: { projectIndex, newName } 
                }));
            }
        });

        listDiv.appendChild(listTitle);

        // Pass projectIndex to displayTodos so we know which project owns these tasks
        const todosContainer = displayTodos(project.getTodos(), projectIndex);
        todosContainer.classList.add("todo-list"); 
        listDiv.appendChild(todosContainer);

        const addTaskBtn = document.createElement("button");
        addTaskBtn.textContent = "+ Add Task";
        addTaskBtn.classList.add("add-task-btn");
        
        addTaskBtn.addEventListener("click", () => {
            document.dispatchEvent(new CustomEvent("openModal", { detail: { projectIndex } }));
        });

        listDiv.appendChild(addTaskBtn);
        main.appendChild(listDiv);
    });
}

// Added projectIndex as a parameter
function displayTodos(todos, projectIndex) {
    const todosDiv = document.createElement("ul");
    
    todos.forEach((todo, todoIndex) => {
        const todoItem = document.createElement("li");
        todoItem.classList.add("todo-item"); 
        const details = todo.getDetails();

        // --- FEATURE 2: PRETTY DISPLAY ---
        const todoHeader = document.createElement("div");
        todoHeader.classList.add("todo-header");

        // Left Side: Checkbox & Title
        const leftGroup = document.createElement("div");
        leftGroup.classList.add("todo-left");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = details.completed;
        if (details.completed) todoItem.classList.add("completed");
        
        checkbox.addEventListener("click", (e) => {
            e.stopPropagation(); 
            todo.toggleCompleted();
            todoItem.classList.toggle("completed");
            // Add this line to trigger a save!
            document.dispatchEvent(new CustomEvent("saveData")); 
        });

        const titleSpan = document.createElement("span");
        titleSpan.classList.add("todo-title");
        titleSpan.textContent = details.title;

        leftGroup.appendChild(checkbox);
        leftGroup.appendChild(titleSpan);

        // Right Side: Badges & Delete Button
        const rightGroup = document.createElement("div");
        rightGroup.classList.add("todo-right");

        const dateBadge = document.createElement("span");
        dateBadge.classList.add("badge", "date-badge");
        dateBadge.textContent = details.dueDate || "No Date";

        const priorityBadge = document.createElement("span");
        priorityBadge.classList.add("badge", `priority-${details.priority}`);
        priorityBadge.textContent = details.priority;

        const deleteTodoBtn = document.createElement("button");
        deleteTodoBtn.classList.add("delete-todo-btn");
        deleteTodoBtn.textContent = "🗑"; // Trash can emoji or use text
        
        // FEATURE 4: Delete Todo Trigger
        deleteTodoBtn.addEventListener("click", (e) => {
            e.stopPropagation(); // Stops the description from toggling
            document.dispatchEvent(new CustomEvent("deleteTodo", { detail: { projectIndex, todoIndex } }));
        });

        rightGroup.appendChild(dateBadge);
        rightGroup.appendChild(priorityBadge);
        rightGroup.appendChild(deleteTodoBtn);

        todoHeader.appendChild(leftGroup);
        todoHeader.appendChild(rightGroup);

        // The hidden description
        const descDiv = document.createElement("div");
        descDiv.classList.add("todo-description");
        descDiv.textContent = details.description || "No description provided.";

        // --- FEATURE 3: FIX SLIDE DOWN ---
        todoItem.addEventListener("click", () => {
            todoItem.classList.toggle("expanded");
        });

        todoItem.addEventListener("dblclick", () => {
            document.dispatchEvent(new CustomEvent("editTodo", { detail: { todo } }));
        });

        todoItem.appendChild(todoHeader);
        todoItem.appendChild(descDiv);
        todosDiv.appendChild(todoItem);
    });

    return todosDiv;
}
export default { displaySidebar, displayMain };