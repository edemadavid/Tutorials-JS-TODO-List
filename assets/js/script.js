// Sample array of tasks
const tasks = [
  "Learn JavaScript",
  "Build a To-Do List",
  "Celebrate progress 🎉",
];

// Assigning Constants from HTML
const taskList = document.querySelector("#tasklist");
const input = document.querySelector(".input-row input");
const addBtn = document.querySelector(".input-row button");

// Clear existing list items
taskList.innerHTML = "";

// Function to render tasks
function renderTasks() {
  taskList.innerHTML = ""; // clear before re-rendering

  // Loop through array and create list items
  tasks.forEach(function (task, index) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = task;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Add line-through when checkbox is checked
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        span.style.textDecoration = "line-through";
        span.style.color = "gray";
      } else {
        span.style.textDecoration = "none";
        span.style.color = "black";
      }
    });

    // Delete functionality
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1); // remove from array
      renderTasks(); // re-render the list
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Add button functionality
addBtn.addEventListener("click", () => {
  const newTask = input.value.trim();
  if (newTask !== "") {
    tasks.push(newTask); // add to array
    input.value = ""; // clear input
    renderTasks(); // re-render
  }
});

// Also allow pressing Enter to add task
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

// Initial render
renderTasks();
