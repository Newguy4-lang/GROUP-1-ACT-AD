let records = [];
let currentFolder = "All";
let storageOK = true;

try {
  records = JSON.parse(localStorage.getItem("records")) || [];
} catch (e) {
  storageOK = false;
  records = [];
}

function persist() {
  try {
    localStorage.setItem("records", JSON.stringify(records));
  } catch (e) {
    storageOK = false;
    alert("Browser storage is blocked. Records will disappear when you refresh. Try Chrome or Safari.");
  }
}

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function saveRecord() {
  let name = document.getElementById("name").value.trim();
  let id = document.getElementById("studentId").value.trim();
  let folder = document.getElementById("folder").value;
  let notes = document.getElementById("notes").value.trim();

  if (name === "" || id === "") {
    alert("Please enter name and ID");
    return;
  }

  records.push({ name: name, id: id, folder: folder, notes: notes });
  persist();

  document.getElementById("name").value = "";
  document.getElementById("studentId").value = "";
  document.getElementById("notes").value = "";

  showRecords();
}

function deleteRecord(index) {
  records.splice(index, 1);
  persist();
  showRecords();
}

function showFolder(folderName) {
  currentFolder = folderName;
  showRecords();
}

function showRecords() {
  let rows = "";

  for (let i = 0; i < records.length; i++) {
    let r = records[i];
    if (currentFolder === "All" || r.folder === currentFolder) {
      rows += "<tr>" +
        "<td>" + esc(r.name) + "</td>" +
        "<td>" + esc(r.id) + "</td>" +
        "<td>" + esc(r.folder) + "</td>" +
        "<td>" + esc(r.notes) + "</td>" +
        "<td><button class='delete' onclick='deleteRecord(" + i + ")'>Delete</button></td>" +
        "</tr>";
    }
  }

  document.getElementById("list").innerHTML = rows;

  let tabs = document.querySelectorAll(".tabs button");
  for (let t = 0; t < tabs.length; t++) {
    tabs[t].classList.toggle("active", tabs[t].textContent === currentFolder);
  }
}

showRecords();
