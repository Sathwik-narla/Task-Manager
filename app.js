const form = document.getElementById("taskForm")
const taskList = document.getElementById("taskList")

form.addEventListener("submit", function(e){

e.preventDefault()

let taskName = document.getElementById("taskName").value

let li = document.createElement("li")

li.className = "list-group-item d-flex justify-content-between align-items-center"

li.innerHTML = `

<div>
<input type="checkbox" class="form-check-input me-2 completeCheck">
<span class="task-text">${taskName}</span>
</div>

<div>
<button class="btn btn-warning btn-sm editBtn me-2">Edit</button>
<button class="btn btn-danger btn-sm deleteBtn">Delete</button>
</div>

`

taskList.appendChild(li)

document.getElementById("taskName").value = ""

})

taskList.addEventListener("click", function(e){

// DELETE
if(e.target.classList.contains("deleteBtn")){
e.target.closest("li").remove()
}

// COMPLETE
if(e.target.classList.contains("completeCheck")){
let text = e.target.nextElementSibling
text.classList.toggle("completed")
}

// EDIT
if(e.target.classList.contains("editBtn")){

let li = e.target.closest("li")
let span = li.querySelector(".task-text")

if(e.target.textContent === "Edit"){

let currentText = span.textContent

span.innerHTML = `<input type="text" class="form-control form-control-sm editInput" value="${currentText}">`

e.target.textContent = "Save"

}else{

let input = li.querySelector(".editInput")

span.textContent = input.value

e.target.textContent = "Edit"

}

}

})