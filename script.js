const display = document.getElementById("display");
const toggle = document.getElementById("modeToggle");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

function func(type) {
  let x = parseFloat(display.value);
  if (isNaN(x)) return;

  if (type === "sin") display.value = Math.sin(x * Math.PI / 180);
  if (type === "cos") display.value = Math.cos(x * Math.PI / 180);
  if (type === "tan") display.value = Math.tan(x * Math.PI / 180);
  if (type === "log") display.value = Math.log10(x);
}

function square() {
  let x = parseFloat(display.value);
  if (!isNaN(x)) display.value = x * x;
}

function sqrt() {
  let x = parseFloat(display.value);
  if (!isNaN(x)) display.value = Math.sqrt(x);
}

function factorial() {
  let n = parseInt(display.value);
  if (isNaN(n) || n < 0) return;

  let fact = 1;
  for (let i = 1; i <= n; i++) fact *= i;
  display.value = fact;
}

/* ===== DARK / LIGHT TOGGLE ===== */
toggle.addEventListener("change", () => {
  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");
});
