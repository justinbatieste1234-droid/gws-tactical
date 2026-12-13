// owlbear-extension/src/moveKeys.js
var MOVEBOX_KEY = "codelock.movebox";
var MOVEBOX_RESET_KEY = "codelock.movebox.reset";

// owlbear-extension/src/movebox.js
var box = document.getElementById("b");
var paint = () => {
  let m = null;
  try {
    m = JSON.parse(localStorage.getItem(MOVEBOX_KEY) ?? "null");
  } catch {
  }
  if (!m) {
    document.getElementById("n").textContent = "";
    document.getElementById("v").textContent = "";
    return;
  }
  document.getElementById("n").textContent = `MOVE \xB7 ${m.name}`;
  document.getElementById("v").innerHTML = m.over ? `${m.over} sq over <small>(${m.spent} of ${m.budget} sq used)</small>` : `${m.left} sq left <small>${m.leftMeters} m of ${m.budgetMeters} m</small>`;
  box.className = m.over ? "over" : m.left <= 1 ? "low" : "";
};
window.addEventListener("storage", paint);
document.getElementById("r").onclick = () => localStorage.setItem(MOVEBOX_RESET_KEY, String(Date.now()));
paint();
