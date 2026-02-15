const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// Add Task Function
function addTask() {
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create elements
  const li = document.createElement("li");
  const span = document.createElement("span");
  const deleteBtn = document.createElement("button");

  span.textContent = taskText;
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  // Mark complete
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Delete task
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  list.appendChild(li);

  input.value = "";
}

// Button click
addBtn.addEventListener("click", addTask);

// Press Enter
input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});
