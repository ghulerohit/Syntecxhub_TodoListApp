let taskList =
JSON.parse(localStorage.getItem("tasks")) || [];

const list =
document.getElementById("taskList");

function saveTasks(){
localStorage.setItem(
"tasks",
JSON.stringify(taskList)
);
}

function renderTasks(){
list.innerHTML="";
taskList.forEach((task,index)=>{
let li=document.createElement("li");
if(task.completed){
li.classList.add("completed");
}
li.innerHTML=`
<span onclick="toggleComplete(${index})">
✅ ${task.text}
</span>
<span class="delete"
onclick="deleteTask(${index})">
🗑
</span>
`;
list.appendChild(li);
});
}

function addTask(){
let input=
document.getElementById("taskInput");
let text=input.value.trim();
if(text==="") return;
taskList.push({
text:text,
completed:false
});
input.value="";
saveTasks();
renderTasks();
}

function deleteTask(index){
taskList.splice(index,1);
saveTasks();
renderTasks();
}

function toggleComplete(index){
taskList[index].completed=
!taskList[index].completed;
saveTasks();
renderTasks();
}

renderTasks();
