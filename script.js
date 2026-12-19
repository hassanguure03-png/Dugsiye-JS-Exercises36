
const colorPicker = document.getElementById("colorPicker");
const colorPreview = document.getElementById("colorPreview");
const colorHistory = document.getElementById("colorHistory");
const clearHistoryButton = document.getElementById("clearHistoryButton");

colorPicker.addEventListener("input", function() {
    const selectedColor = colorPicker.value;

    colorPreview.style.backgroundColor = selectedColor;

    const listItem = document.createElement("li");
    listItem.textContent = selectedColor;

    colorHistory.appendChild(listItem);
});

clearHistoryButton.addEventListener("click", function() {
    colorHistory.innerHTML = "";
});
