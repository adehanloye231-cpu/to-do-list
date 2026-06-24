// STEP 1: Select Elements

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");

// Total task count
let totalTasks = 0;

// STEP 2: Add Button Event

addBtn.addEventListener("click", addTask);

// Function to add task
function addTask() {

    // STEP 3: Get Input Value

    const taskText = taskInput.value.trim();

    // Validation

    if(taskText === ""){
        alert("Please enter a task!");
        return;
    }

    // STEP 4: Create Task Item

    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    // Complete Button

    const completeBtn = document.createElement("button");
    completeBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
    completeBtn.classList.add("complete-btn");

    // Delete Button

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    deleteBtn.classList.add("delete-btn");

    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("buttons");

    buttonContainer.appendChild(completeBtn);
    buttonContainer.appendChild(deleteBtn);

    taskDiv.appendChild(taskSpan);
    taskDiv.appendChild(buttonContainer);

    // STEP 5: Display Task

    taskList.appendChild(taskDiv);

    // Update Counter

    totalTasks++;
    updateCounter();

    // Clear Input

    taskInput.value = "";

    // BONUS: Complete Task

    completeBtn.addEventListener("click", function(){

        taskSpan.classList.toggle("completed");

    });

    // STEP 6: Delete Task

    deleteBtn.addEventListener("click", function(){

        taskDiv.remove();

        totalTasks--;
        updateCounter();

    });

}

// Counter Function

function updateCounter(){

    taskCounter.textContent =
    `Total Tasks: ${totalTasks}`;

}