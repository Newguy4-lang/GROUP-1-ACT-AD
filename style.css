// list of all records (loaded from the browser's memory)
let records = JSON.parse(localStorage.getItem("records")) || [];

// the folder currently selected
let currentFolder = "All";

// SAVE: add a new record
function saveRecord() {
  let name = document.getElementById("name").value;
  let id = document.getElementById("studentId").value;
  let folder = document.getElementById("folder").value;
  let notes = document.getElementById("notes").value;

  if (name == "" || id == "") {
    alert("Please enter name and ID");
    return;
  }

  records.push({ name: name, id: id, folder: folder, notes: notes });
  localStorage.setItem("records", JSON.stringify(records));

  document.getElementById("name").value = "";
  document.getElementById("studentId").value = "";
  document.getElementById("notes").value = "";

  showRecords();
}

// DELETE: remove one record
function deleteRecord(index) {
  records.splice(index, 1);
  localStorage.setItem("records", JSON.stringify(records));
  showRecords();
}

// FOLDER: choose which folder to show
function showFolder(folderName) {
  currentFolder = folderName;
  showRecords();
}

// SHOW: draw the table
function showRecords() {
  let rows = "";

  for (let i = 0; i < records.length; i++) {
    let r = records[i];
    if (currentFolder == "All" || r.folder == currentFolder) {
      rows += "<tr>" +
        "<td>" + r.name + "</td>" +
        "<td>" + r.id + "</td>" +
        "<td>" + r.folder + "</td>" +
        "<td>" + r.notes + "</td>" +
        "<td><button class='delete' onclick='deleteRecord(" + i + ")'>Delete</button></td>" +
        "</tr>";
    }
  }

  document.getElementById("list").innerHTML = rows;

  // highlight the selected tab
  let tabs = document.querySelectorAll(".tabs button");
  for (let t = 0; t < tabs.length; t++) {
    if (tabs[t].textContent == currentFolder) {
      tabs[t].classList.add("active");
    } else {
      tabs[t].classList.remove("active");
    }
  }
}

showRecords();
