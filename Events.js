// Activity 1: Basic Event Handling
// Task 1: Add a click event listener to a button that changes the text content of a paragraph.

const paragraph = document.querySelector("#para");
const btn = document.querySelector("#btn");

btn.addEventListener("click", function () {
  paragraph.innerHTML = "When we click the button the change their Text ";
});

// ________________________________________________________________________

// Task 2: Add a double-click event listener to an image that toggles its visibility.

const doubleClick = document.querySelector("#img");

doubleClick.addEventListener("dblclick", function () {
  doubleClick.style.display = "none";
});

//  _________________________________________________________________________________________

// Activity 2: Mouse Events

// Task 3: Add a mouseover event listener to an element that changes its background color.

const heading = document.querySelector("#head");

// When we mouse over
heading.addEventListener("mouseover", function () {
  heading.style.backgroundColor = "red";
});

//When we mouse out
heading.addEventListener("mouseout", function () {
  heading.style.backgroundColor = "white";
});

// ____________________________________________________________________________

// Activity 3: Keyboard Events

// Task 5: Add a keydown event listener to an input field that logs the key pressed to the console.

const keydownInput = document.getElementById("keydownInput");
console.log(keydownInput);

keydownInput.addEventListener("keydown", (event) => {
  console.log(`Key pressed: ${event.key}`);
});

// Task 6: Add a keyup event listener to an input field that displays the current value in a paragraph.

const para = document.getElementById("paragra");
console.log(para);

keydownInput.addEventListener("keydown", (event) => {
  para.textContent = `${keydownInput.value}`;
});

//  _____________________________________________________________________________

// Activity 4: Form Events

// Task 7: Add a submit event listener to a form that prevents the default submission and logs the form data to the console.
const form = document.querySelector("#form");
console.log(form);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const fromData = new FormData(form);

  for (let [key, value] of fromData.entries()) {
    console.log(`${key} : ${value}`);
  }
});

// Task 8: Add a change event listener to a select dropdown that displays the selected value in a paragraph.

const select = document.querySelector("#mySelect");
const output = document.querySelector("#output");

select.addEventListener("change", function (e) {
  output.textContent = `${select.value}`;
});

// __________________________________________________________________________
