let users = ["Ardit", "Elira", "Jon", "Sara"];

function renderUsers() {
  const list = document.getElementById("userList");
  list.innerHTML = "";

  users.forEach(function(name, index) {
    const card = document.createElement("div");
    card.className = "user-card";

    const nameSpan = document.createElement("span");
    nameSpan.textContent = name;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function() {
      deleteUser(index);
    };

    card.appendChild(nameSpan);
    card.appendChild(deleteBtn);
    list.appendChild(card);
  });
}

function addUser() {
  const input = document.getElementById("userInput");
  const name = input.value.trim();

  if (name === "") return;

  users.push(name);
  input.value = "";
  renderUsers();
}

function deleteUser(index) {
  users.splice(index, 1);
  renderUsers();
}

function clearAll() {
  users = [];
  renderUsers();
}

document.getElementById("addBtn").addEventListener("click", addUser);

document.getElementById("userInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter") addUser();
});

renderUsers();
