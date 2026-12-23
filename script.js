function openpopup() {
    document.getElementById("popup").style.display = "flex";
    document.getElementById("dateinput").valueAsDate = new Date();
}

function closepopup() {
    document.getElementById("popup").style.display = "none";
}

function renderTasks(tasks) {
    console.log("task received:", tasks);
    const list = document.getElementById("tasklist");
    list.innerHTML = "";


    tasks.forEach((task, index) => {
        const li=document.createElement("li");
        li.textContent = task;

        const delBtn = document.createElement("button");
        delBtn.textContent= "Delete";
        delBtn.className = "Delete-btn";
        delBtn.onclick = async () => {
            const updated = await window.pywebview.api.remove(index);
            renderTasks(updated);
        };
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}

    


async function saveTask() {
    const text = document.getElementById("taskinput").value.trim();
    const time = document.getElementById("timeinput").value;
    const date = document.getElementById("dateinput").value;

    if (!text){
        console.log("stopped task input is empty");
        return;
    }

    const fullTask = `${text}${date ? " - " + date : ""}${time ? " at " + time :""}`;
    const updatedtasks = await window.pywebview.api.add(fullTask);

    renderTasks(updatedtasks);
    document.getElementById("taskinput").value = "";
    document.getElementById("dateinput").value = "";
    closepopup();
}

window.addEventListener("pywebviewready", async () => {
    const savedTasks = await window.pywebview.api.get_tasks();
    renderTasks(savedTasks);
});