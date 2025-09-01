var display = document.getElementById("display");
var expr = "";

function appendValue(val) {
  // avoid two dots in a row
  if (val === "." && expr.slice(-1) === ".") return;
  expr += val;
  display.value = expr;
}

function clearAll() {
  expr = "";
  display.value = "";
}

function calculate() {
  if (!expr) return;
  try {
    // Beginner-friendly: eval is okay for local practice
    var result = eval(expr);
    display.value = result;
    expr = String(result);
  } catch (e) {
    display.value = "Error";
    expr = "";
  }
}
