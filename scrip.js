// LOAD RECORDS
let records = [];

try {
    records = JSON.parse(localStorage.getItem("records")) || [];
} catch (error) {
    records = [];
}

// CURRENT FOLDER
let currentFolder = "All";

// SAVE RECORD
function saveRecord() {

    let name = document.getElementById("name").value.trim();
    let id = document.getElementById("studentId").value.trim();
    let folder = document.getElementById("folder").value;
    let notes = document.getElementById("notes").value.trim();

    if (name === "" || id === "") {
        alert("Please enter name and ID");
        return;
    }

    // ADD RECORD
    records.push({
        name: name,
        id: id,
        folder: folder,
        notes: notes
    });

    // SAVE TO LOCAL STORAGE
    localStorage.setItem("records", JSON.stringify(records));

    // CLEAR INPUTS
    document.getElementById("name").value = "";
    document.getElementById("studentId").value = "";
    document.getElementById("notes").value = "";

    alert("Record saved successfully!");

    showRecords();
}

// DELETE RECORD
function deleteRecord(index) {

    if (confirm("Are you sure you want to delete this record?")) {

        records.splice(index, 1);

        localStorage.setItem("records", JSON.stringify(records));

        showRecords();
    }
}

// SELECT FOLDER
function showFolder(folderName) {

    currentFolder = folderName;

    showRecords();
}

// DISPLAY RECORDS
function showRecords() {

    let list = document.getElementById("list");

    if (!list) return;

    list.innerHTML = "";

    for (let i = 0; i < records.length; i++) {

        let r = records[i];

        if (currentFolder === "All" || r.folder === currentFolder) {

            let row = document.createElement("tr");

            let values = [
                r.name,
                r.id,
                r.folder,
                r.notes
            ];

            values.forEach(function(value) {

                let cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            let actionCell = document.createElement("td");

            let button = document.createElement("button");

            button.textContent = "Delete";
            button.className = "delete";
            button.type = "button";

            button.onclick = function() {
                deleteRecord(i);
            };

            actionCell.appendChild(button);

            row.appendChild(actionCell);

            list.appendChild(row);
        }
    }

    // HIGHLIGHT SELECTED FOLDER
    let tabs = document.querySelectorAll(".tabs button");

    tabs.forEach(function(tab) {

        if (tab.textContent.trim() === currentFolder) {
            tab.classList.add("active");
        } else {
            tab.classList.remove("active");
        }

    });

}

// LOAD AFTER HTML IS READY
document.addEventListener("DOMContentLoaded", function() {

    showRecords();

});
