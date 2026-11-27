
let tasks = [];
let backup = [];

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value === "") {
        alert("Please enter a task");
    } else {
        tasks.push(input.value);
        input.value = "";
        showTasks();
    }
}

function showTasks() {
    let list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(function(task, index) {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.innerText = task;

        span.onclick = function() {
            span.classList.toggle("completed");
        };

        let deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";

        deleteButton.onclick = function() {
            tasks.splice(index, 1);
            showTasks();
        };

        li.appendChild(span);
        li.appendChild(deleteButton);

        list.appendChild(li);
    });
}

function backupTasks() {
    backup = [...tasks];
    alert("Backup successful");
}

function restoreTasks() {
    tasks = [...backup];
    showTasks();
}

function resetTasks() {
    tasks = [];
    showTasks();
}

document.getElementById("taskInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
