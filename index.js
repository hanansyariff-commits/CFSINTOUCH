function showMessage() {
    alert("Welcome to eFootball Hub! ⚽");
}

function addNews() {
    const newsList = document.getElementById("newsList");

    const newItem = document.createElement("li");
    newItem.textContent = "New event coming soon in eFootball!";

    newsList.appendChild(newItem);
}