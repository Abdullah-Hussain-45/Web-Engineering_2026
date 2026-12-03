
function formatBill(outcome) {
  if (typeof outcome === "string") return `[Notice] ${outcome}`;

  const { gross, tipRate, tipVal, grandTotal, partySize, sharePerHead } = outcome;
  
  return [
    "----------------------------------",
    "         PAYMENT RECEIPT          ",
    "----------------------------------",
    `Base Amount  : $${gross.toFixed(2)}`,
    `Gratuity (${tipRate}%) : $${tipVal.toFixed(2)}`,
    `Grand Total  : $${grandTotal.toFixed(2)}`,
    `Split (${partySize} pax): $${sharePerHead.toFixed(2)} each`,
    "----------------------------------"
  ].join("\n");
}

function calculateTip(subtotal, tipPercent = 15, splitCount = 1) {
  // Input Validation Rules
  if (typeof subtotal !== "number" || Number.isNaN(subtotal) || subtotal < 0) {
    return "Invalid subtotal: Must be a non-negative number.";
  }

  if (typeof tipPercent !== "number" || Number.isNaN(tipPercent) || tipPercent < 0) {
    return "Invalid tip percentage: Must be a number zero or greater.";
  }

  if (typeof splitCount !== "number" || !Number.isInteger(splitCount) || splitCount < 1) {
    return "Invalid split size: Must be a whole number of at least 1.";
  }

  const tipVal = subtotal * (tipPercent / 100);
  const grandTotal = subtotal + tipVal;
  const sharePerHead = grandTotal / splitCount;

  return {
    gross: subtotal,
    tipRate: tipPercent,
    tipVal,
    grandTotal,
    partySize: splitCount,
    sharePerHead
  };
}

console.log(formatBill(calculateTip(85.50)));
console.log(formatBill(calculateTip(140.00, 18, 3)));
console.log(formatBill(calculateTip(100, "15")));