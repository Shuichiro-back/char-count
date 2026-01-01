const textInput = document.getElementById("textInput");
const countSpan = document.getElementById("count");
const countSpaceCheckbox = document.getElementById("countSpace");
const countButton = document.getElementById("countButton");

countButton.addEventListener("click", () => {
  let text = textInput.value;

  if (!countSpaceCheckbox.checked) {
    text = text.replace(/\s/g, "");
  }

  countSpan.textContent = text.length;
});
