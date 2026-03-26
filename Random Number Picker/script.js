function pickRandomName() {
    const namesInput = document.getElementById("names").value.trim();
    if (!namesInput) {
        alert("Please enter some names.");
        return;
    }
    const namesArray = namesInput.split(",").map(name => name.trim()).filter(name => name);
    if (names.length === 0) {
        alert("Please enter valid names.");
        return;
    }
    const randomIndex = Math.floor(Math.random() * namesArray.length);

    const resultDiv = document.getElementById("result");
    resultDiv.textContent = `Random Name: ${namesArray[randomIndex]}`;

}
function clearNames() {
    document.getElementById("names").value = "";
    document.getElementById("result").value = "";
}