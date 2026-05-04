// Get elements from HTML
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

// Add task when button is clicked
addBtn.addEventListener("click", function () {
    const taskText = input.value;

    // Prevent empty tasks
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    // Create new list item
    const li = document.createElement("li");
    li.textContent = taskText;

    // Mark task as complete when clicked
    li.addEventListener("click", function () {
        li.style.textDecoration = "line-through";
    });

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", function () {
        taskList.removeChild(li);
    });

    // Add delete button to task
    li.appendChild(deleteBtn);

    // Add task to list
    taskList.appendChild(li);

    // Clear input field
    input.value = "";
});