// adding event listiners
const toggleBtn = document.getElementById("themeToggle");
const body = document.body;

// event listeners
// keyboard

// mouse event
// click , hover,

toggleBtn.addEventListener("click", switchTheme);

function switchTheme() {
  const isDark = body.classList.contains("dark");

  // if (isDark) {
  //   body.className = "light";
  //   toggleBtn.textContent = "Dark mode";
  // } else {
  //   body.className = "dark";
  //   toggleBtn.textContent = "Light mode";
  // }

  body.classList.toggle("dark", !isDark);
  body.classList.toggle("light", isDark);
  toggleBtn.textContent = isDark ? "dark mode" : "light mode";
}

//introducton to  event listeners
// mouse event
// keyboard event

// mouse event
// click event  fire's of when an element is clicked

// const clickBtn = document.getElementById("clickMeBtn");
// const clickMessage = document.getElementById("message");

// clickBtn.addEventListener("click", () => {
//   clickMessage.textContent = "Button clicked";
// });

// doubleClick (dblclick) fire's of when an element is double-clicked

// const clickBtn = document.getElementById("clickMeBtn");
const clickMessage = document.getElementById("message");

// clickBtn.addEventListener("dblclick", () => {
//   clickMessage.textContent = "Button clicked";
// });

// mouseover  fire's when the mouse enters and element

const box = document.getElementById("box");

// box.addEventListener("mouseover", () => {
//   box.style.backgroundColor = "blue";
// });
// box.addEventListener("mouseout", () => {
//   box.style.backgroundColor = "red";
// });

// mouse move
const tracker = document.getElementById("tracker");
const coords = document.getElementById("coords");

tracker.addEventListener("mousemove", function (property) {
  let result = `x axis: ${property.clientX}  y axis: ${property.clientY}`;
  clickMessage.textContent = result;

  let x = property.clientX;
  let y = property.clientY;
  let z = property.offsetX;
  tracker.style.background = `rgb(${x}, ${y}, ${z})`;
});
