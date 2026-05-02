const invoiceDate = document.getElementById("invoiceDate");
const itemsTable = document.getElementById("itemsTable");
const subtotalDisplay = document.getElementById("subtotal");
const taxRateInput = document.getElementById("taxRate");
const taxAmountDisplay = document.getElementById("taxAmount");
const otherCostsInput = document.getElementById("otherCosts");
const grandTotalDisplay = document.getElementById("grandTotal");
const addRowBtn = document.getElementById("addRowBtn");
const clearBtn = document.getElementById("clearBtn");

invoiceDate.valueAsDate = new Date();

function calculateTotals() {
  const amountInputs = document.querySelectorAll(".amount");
  let subtotal = 0;

  amountInputs.forEach(function (input) {
    const amount = parseFloat(input.value) || 0;
    subtotal += amount;
  });

  const taxRate = parseFloat(taxRateInput.value) || 0;
  const otherCosts = parseFloat(otherCostsInput.value) || 0;

  const taxAmount = subtotal * (taxRate / 100);
  const grandTotal = subtotal + taxAmount + otherCosts;

  subtotalDisplay.textContent = "$" + subtotal.toFixed(2);
  taxAmountDisplay.textContent = "$" + taxAmount.toFixed(2);
  grandTotalDisplay.textContent = "$" + grandTotal.toFixed(2);
}

function addRow() {
  const newRow = document.createElement("tr");

  newRow.innerHTML = `
    <td>
      <input type="text" placeholder="New item description" />
    </td>
    <td>
      <input type="number" class="amount" value="0" min="0" step="0.01" />
    </td>
  `;

  itemsTable.appendChild(newRow);

  const newAmountInput = newRow.querySelector(".amount");
  newAmountInput.addEventListener("input", calculateTotals);

  calculateTotals();
}

function clearForm() {
  const inputs = document.querySelectorAll("input");
  const textareas = document.querySelectorAll("textarea");

  inputs.forEach(function (input) {
    if (input.type === "number") {
      input.value = 0;
    } else if (input.type === "date") {
      input.valueAsDate = new Date();
    } else {
      input.value = "";
    }
  });

  textareas.forEach(function (textarea) {
    textarea.value = "";
  });

  calculateTotals();
}

document.addEventListener("input", calculateTotals);
addRowBtn.addEventListener("click", addRow);
clearBtn.addEventListener("click", clearForm);

calculateTotals();
