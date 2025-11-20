function changeName() {
    let name = prompt("Enter your name:");
    if (name) {
        document.getElementById("username").textContent = name;
    }
}
