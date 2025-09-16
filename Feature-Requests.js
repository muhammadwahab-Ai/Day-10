// Feature Requests

// 1. Click Event Script: Add a click event listener to a button to change the text content of a paragraph.

const paragraph = document.querySelector("#para");
const button = document.querySelector("#btn");

button.addEventListener("click", function () {
  paragraph.textContent = "Button is Clicked....";
});

// 2. Mouse Events Script: Handle mouseover and mouseout events to change the background color of an element.

console.log(paragraph); //Access the Top paragraph

paragraph.addEventListener("mouseover", function () {
  //when we mouseover
  paragraph.style.backgroundColor = "red";
});

paragraph.addEventListener("mouseout", function () {
  paragraph.style.backgroundColor = "white";
});

// 3. Keyboard Events Script: Log key presses and display input field values using keydown and keyup event listeners.

const input = document.querySelector("#sampleInput");

input.addEventListener("keypress", function (e) {
  console.log(`key is pressed = ${e.key}`);
});

// 4. Form Events Script: Handle form submission and change events on a select dropdown

const select = document.querySelector("#select");

select.addEventListener("change", function () {
  console.log(`you select the ${select.value}`);
});


// 5. Event Delegation Script: Demonstrate event delegation by handling events on dynamically added child elements.

const ul = document.querySelector("#ul");
const appendbtn = document.querySelector("#appenBtn");

appendbtn.addEventListener("click", function () {
    const child = document.createElement("LI")
    child.textContent = "I am child LI"
    ul.appendChild(child)
});
