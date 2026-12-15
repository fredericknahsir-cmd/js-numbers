console.log("NumberLab ready");

let quantity = 3;
let priceText = "19.95";
let unitPrice = Number(priceText);
console.log(typeof unitPrice);
console.log(typeof quantity);
console.log(typeof priceText);
console.log(unitPrice * quantity);
console.log("5" + "2");

console.log(0.1 + 0.2);
console.log((0.1 + 0.2).toFixed(2));

console.log(Number("19.95"));
console.log(parseInt("19.95", 10));
console.log(parseFloat("19.95"));
console.log(Number("12kg"));
console.log(parseFloat("12kg"));
console.log(Number(""));

console.log(Number.isNaN(Number("hello")));
console.log(Number.isInteger(3.5));
console.log(Number.isFinite(Infinity));

const priceInput = document.getElementById("price");
const quantityInput = document.getElementById("quantity");
const calculateButton = document.getElementById("calculate");
const result = document.getElementById("result");

function calculateOrder() {
    const price = Number(priceInput.value);
    const qty = Number(quantityInput.value);

    if (priceInput.value.trim() === "" ||
        quantityInput.value.trim() === "" ||
        !Number.isFinite(price) || price < 0 ||
        !Number.isInteger(qty) || qty <= 0) {
        result.textContent = "Enter a valid price and quantity.";
        return;
     }

     const subtotal = price * qty;
     result.textContent = `Subtotal: $${subtotal.toFixed(2)}`;
}

calculateButton.addEventListener("click", calculateOrder);