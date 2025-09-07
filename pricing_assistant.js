// pricing_assistant.js
const productName = "L’AMORE Hoodie";
const costPerUnit = 12.50;
const basePrice = 19.99;
const discountRate = 0.15;
const salesTaxRate = 0.07;
const fixedMonthlyCosts = 1500;

const money = (n) => Number(n).toFixed(2);

const discountedPrice = basePrice * (1 - discountRate);
const finalPriceWithTax = discountedPrice * (1 + salesTaxRate);
const profitPerUnit = finalPriceWithTax - costPerUnit;
const isProfitablePerUnit = profitPerUnit > 0;
const breakEvenUnits = isProfitablePerUnit ? Math.ceil(fixedMonthlyCosts / profitPerUnit) : Infinity;

console.log("=== Pricing Assistant Output ===");
console.log(`Product: ${productName}`);
console.log(`Discounted Price (before tax): $${money(discountedPrice)}`);
console.log(`Final Price (with tax): $${money(finalPriceWithTax)}`);
console.log(`Profit per Unit: $${money(profitPerUnit)}`);
console.log(`Break-even Units: ${isProfitablePerUnit ? breakEvenUnits : "Not reachable (non-profitable per unit)"}`);
console.log(`Profitable per Unit?: ${isProfitablePerUnit}`);
