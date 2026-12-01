
// Select the HTML elements
const container = document.querySelector("#container");
const countInput = document.querySelector("#count");
const sizeInput = document.querySelector("#size");
const patternInput = document.querySelector("#pattern");
const button = document.querySelector("#generate");


// Define a function with three parameters
function generatePattern(count, size, pattern) {

  // Clear the previous pattern
  container.innerHTML = "";

  // An array of possible colors
  const colors = ["blue", "red", "black"];

  // Repeat the code based on the count parameter
  for (let i = 0; i < count; i++) {

    let color = "blue";

    // Determine the color based on the pattern
    if (pattern === "alternating") {

      // Alternate colors using the index
      if (i % 2 === 0) {
        color = "blue";
      } else {
        color = "black";
      }

    } else if (pattern === "random") {

      // Pick a random color from the array
      let index = Math.floor(Math.random() * colors.length);
      color = colors[index];

    }

    // Generate a new HTML element
    container.innerHTML += `
      <div class="square"
        style="
          width: ${size}px;
          height: ${size}px;
          background-color: ${color};
        ">
      </div>
    `;
  }
}


// Get the current values from the controls
function updatePattern() {
  let count = Number(countInput.value);
  let size = Number(sizeInput.value);
  let pattern = patternInput.value;

  // Call the function with the current values
  generatePattern(count, size, pattern);
}


// Run the function when the user interacts
countInput.addEventListener("input", updatePattern);
sizeInput.addEventListener("input", updatePattern);
patternInput.addEventListener("change", updatePattern);
button.addEventListener("click", updatePattern);


// Generate the initial pattern when the page loads
updatePattern();
