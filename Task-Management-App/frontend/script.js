let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

    let taskInput = document.getElementById("taskInput");
    let dueDate = document.getElementById("dueDate");

    if(taskInput.value.trim() === ""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        text: taskInput.value,
        dueDate: dueDate.value,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";
    dueDate.value = "";

    displayTasks();
}

function displayTasks(){

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `
        <div class="task-info">
            <strong class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </strong>
            <br>
            <small>📅 Due: ${task.dueDate || "Not Set"}</small>
        </div>

        <div class="task-buttons">

            <button class="complete-btn"
            onclick="toggleTask(${index})">
            ${task.completed ? "Undo" : "Done"}
            </button>

            <button class="edit-btn"
            onclick="editTask(${index})">
            Edit
            </button>

            <button class="delete-btn"
            onclick="deleteTask(${index})">
            Delete
            </button>

        </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();
}

function editTask(index){

    let updatedTask =
    prompt(
        "Edit Task",
        tasks[index].text
    );

    if(updatedTask !== null &&
       updatedTask.trim() !== ""){

        tasks[index].text = updatedTask;

        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );

        displayTasks();
    }
}

function deleteTask(index){

    tasks.splice(index,1);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();
}

function searchTask(){

    let input =
    document.getElementById("searchTask")
    .value.toLowerCase();

    let items =
    document.querySelectorAll("#taskList li");

    items.forEach(item=>{

        if(item.innerText
            .toLowerCase()
            .includes(input))
        {
            item.style.display="";
        }
        else
        {
            item.style.display="none";
        }

    });
}