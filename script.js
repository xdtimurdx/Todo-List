let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveToStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function openpopup() {
    document.getElementById("popup").style.display = "flex";
    document.getElementById("dateinput").valueAsDate = new Date();
}

function closepopup() {
    document.getElementById("popup").style.display = "none";
}

function renderTasks() {
    const list = document.getElementById("tasklist");
    list.innerHTML = "";


    tasks.forEach((task, index) => {
        const li= document.createElement("li");
        li.textContent = task;

        const delBtn = document.createElement("button");
        delBtn.textContent= "Delete";
        delBtn.className = "Delete-btn";
        delBtn.onclick =  () => {
            tasks.splice(index, 1);
            saveToStorage();
            renderTasks();
        };
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}

    


    function saveTask() {
    const text = document.getElementById("taskinput").value.trim();
    const time = document.getElementById("timeinput").value;
    const date = document.getElementById("dateinput").value;

    if (!text){
        console.log("stopped task input is empty");
        return;
    }

    const fullTask = `${text}${date ? " - " + date : ""}${time ? " at " + time :""}`;
    tasks.push(fullTask);
    saveToStorage();
    renderTasks();
    document.getElementById("taskinput").value = "";
    document.getElementById("dateinput").value = "";
    closepopup();
}

renderTasks();

