const getform = document.getElementById("form");
const textbox = document.getElementById("textbox");
const listgroup = document.getElementById("list-group");

function addTask() {
    if (textbox.value === '') {
        alert("You must write sometnings!!!");
        return;
    } else {
        let li = document.createElement("li");
        li.innerHTML = textbox.value;
        // li.classList.add("completed");

        let div = document.createElement("div");

        /* let editbutton = document.createElement("button");
        editbutton.type = "button";
        editbutton.classList.add("editbtn");
        editbutton.innerHTML = '<i class="fas fa-edit"></i>'; */

        let dobutton = document.createElement("button");
        dobutton.type = "button";
        dobutton.classList.add("dobtn");
        dobutton.textContent = "Done";
        dobutton.innerHTML = '<i class="fas fa-check"></i>';

        let delbutton = document.createElement("button");
        delbutton.type = "button";
        delbutton.classList.add("delbtn");
        delbutton.textContent = "Delete";
        delbutton.innerHTML = '<i class="fas fa-trash-alt"></i>';

        // div.appendChild(editbutton);
        div.appendChild(dobutton);
        div.appendChild(delbutton);
        li.appendChild(div);
        listgroup.appendChild(li);
    }

    textbox.value = '';
    textbox.focus();
    saveData();
};

// Dobutton And Delbutton Creation 

listgroup.addEventListener("click", function (e) {
    const clickedButton = e.target.closest("button");
    if (!clickedButton)
        return;
    if (clickedButton.classList.contains("dobtn")) {
        clickedButton.closest("li").classList.toggle("completed");
        clickedButton.closest("button").classList.toggle("color");
        saveData();
    } else {
        if (clickedButton.classList.contains("delbtn")) {
            clickedButton.closest("li").classList.add("deleted");
            saveData();
        };
    };

});

// Save Data in Local Storage 

function saveData() {
    localStorage.setItem("data", listgroup.innerHTML);
};

// Show Data in Document  

function showTask() {
    listgroup.innerHTML = localStorage.getItem("data");
};

showTask();