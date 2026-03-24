let currentRate = 0.18;
let splitPeople = 1;

function calculateTip(rate, element) {
  // Handle active button UI
  document
    .querySelectorAll(".tip-btn")
    .forEach((btn) => btn.classList.remove("active"));
  if (element) element.classList.add("active");

  currentRate = rate;
  displayBill();
}

// customTip function
function customTip() {
  const custom = prompt("Enter tip percentage (e.g., 25 for 25%):");
  if (custom && !isNaN(custom)) {
    calculateTip(custom / 100, document.getElementById("customBtn"));
  }
}

// split bill function
function changeSplit(val) {
  splitPeople = Math.max(1, splitPeople + val);
  document.getElementById("splitCount").innerText = splitPeople;
  displayBill();
}

// display function
function displayBill() {
  const bill = parseFloat(document.getElementById("billInput").value) || 0;

  const totalTip = bill * currentRate;
  const totalBill = bill + totalTip;

  // Display values divided by the split count
  document.getElementById("billDisplay").innerText =
    `$${(bill / splitPeople).toFixed(2)}`;
  document.getElementById("tipAmount").innerText =
    `$${(totalTip / splitPeople).toFixed(2)}`;
  document.getElementById("total").innerText =
    `$${(totalBill / splitPeople).toFixed(2)}`;
}

// Update whenever the bill input changes
document.getElementById("billInput").addEventListener("input", displayBill);
