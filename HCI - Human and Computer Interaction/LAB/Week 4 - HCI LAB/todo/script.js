const taskInput = document.getElementById("task-input")
const taskButton = document.getElementById("task-btn")
const taskList = document.getElementById("task-list")

const tasks = []

taskButton.onclick = () =>{
    let task = taskInput.value

    if(task){
        console.log(task)
        tasks.push(task)
        taskInput.value = ''
        displayTask()
    }   
}

function removeTask(index){
    tasks.splice(index, 1)
    displayTask()
}

function displayTask(){
    taskList.innerHTML = ''
    tasks.forEach((task, index) => {
        const li = document.createElement("li")
        li.innerHTML = `${task} <button onclick="removeTask(${index})">Remove</button>`
        taskList.append(li)
    })
}