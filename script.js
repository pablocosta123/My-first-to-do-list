const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value === '') {
        alert("Você deve escrever algo!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; 
        li.appendChild(span);
        
        li.setAttribute("contenteditable", "false"); 
        li.addEventListener('dblclick', function() {
            if (li.getAttribute("contenteditable") == "false") {
                li.setAttribute("contenteditable", "true");
                li.focus();
            }
        });
        
        li.addEventListener('blur', function() {
            li.setAttribute("contenteditable", "false");
        });
        li.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                li.setAttribute("contenteditable", "false");
                e.preventDefault();
            }
        });
    }
    inputBox.value = "";
}

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        if (!e.target.querySelector('span').contains(e.target)) {
            e.target.classList.toggle("checked");
        }
    } 
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
    }
}, false);

inputBox.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});