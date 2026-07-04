const taskList=document.getElementById("taskList");

window.onload=loadTasks;

function addTask(){

const task=document.getElementById("taskInput").value;
const date=document.getElementById("taskDate").value;

if(task=="") return;

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

tasks.push({
task:task,
date:date,
completed:false
});

localStorage.setItem("tasks",JSON.stringify(tasks));

document.getElementById("taskInput").value="";
document.getElementById("taskDate").value="";

loadTasks();

}

function loadTasks(){

taskList.innerHTML="";

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

tasks.forEach((item,index)=>{

const li=document.createElement("li");

if(item.completed)
li.classList.add("completed");

li.innerHTML=`
<strong>${item.task}</strong><br>
${item.date}<br>

<button onclick="completeTask(${index})">Complete</button>

<button onclick="editTask(${index})">Edit</button>

<button onclick="deleteTask(${index})">Delete</button>
`;

taskList.appendChild(li);

});

}

function completeTask(index){

let tasks=JSON.parse(localStorage.getItem("tasks"));

tasks[index].completed=!tasks[index].completed;

localStorage.setItem("tasks",JSON.stringify(tasks));

loadTasks();

}

function editTask(index){

let tasks=JSON.parse(localStorage.getItem("tasks"));

let newTask=prompt("Edit Task",tasks[index].task);

if(newTask){

tasks[index].task=newTask;

localStorage.setItem("tasks",JSON.stringify(tasks));

loadTasks();

}

}

function deleteTask(index){

let tasks=JSON.parse(localStorage.getItem("tasks"));

tasks.splice(index,1);

localStorage.setItem("tasks",JSON.stringify(tasks));

loadTasks();

}