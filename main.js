// Selecting HTML elements
let taskInput = document.querySelector("#taskInput");
let addTaskButton = document.querySelector("#addBtn");
let clearBtn = document.querySelector("#clearButton");
let taskList = document.querySelector("#taskList");

// When user clicks the Add Task button
addTaskButton.addEventListener("click", function () {
  // Getting text entered by the user
  let taskText = taskInput.value;

  // Checking whether input is empty
  if (taskText == "") {
    // Show alert if input is empty
    alert("Enter some text bro fuck you");
  } else {
    // Creating a new list item

    taskInput.value = "";

    let newTask = document.createElement("li");

    // Adding user text inside the list item
    newTask.textContent = taskText;

    // Adding the new task to the task list
    taskList.appendChild(newTask);

    // Displaying the new task in console

    // --------------------------------------------------------------------

    newTask.style.textDecoration = "";

    newTask.addEventListener("click", function () {
      if (newTask.style.textDecoration == "") {
        newTask.style.textDecoration = "line-through";
      } else {
        newTask.style.textDecoration = "";
      }
    });

    // --------------------------------------------------------------------
    clearBtn.addEventListener("click", function () {
      // taskList.innerHTML = "";
      taskList.innerHTML = "My Tasks";
    });
  }
});
