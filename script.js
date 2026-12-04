
// Get HTML Elements

const priceInput = document.getElementById("price");
const discountInput = document.getElementById("discount");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const errorMessage = document.getElementById("errorMessage");
const resultSection = document.getElementById("result");


// Function to calculate discount

function calculateDiscount(price, discount) {

    const discountAmount = (price * discount) / 100;

    const finalPrice = price - discountAmount;

    return {
        originalPrice: price,
        discountAmount: discountAmount,
        finalPrice: finalPrice,
        discountPercentage: discount
    };
}


// Function to format currency

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    }).format(amount);
}


// Calculate Button Event

calculateBtn.addEventListener("click", function () {

    const priceValue = priceInput.value.trim();
    const discountValue = discountInput.value.trim();

    errorMessage.textContent = "";
    resultSection.classList.remove("show");

    // Validate empty fields

    if (priceValue === "" || discountValue === "") {
        errorMessage.textContent =
            "Please enter both price and discount percentage.";
        return;
    }

    // Validate numbers

    const price = Number(priceValue);
    const discount = Number(discountValue);

    if (
        !Number.isFinite(price) ||
        !Number.isFinite(discount)
    ) {
        errorMessage.textContent =
            "Only valid numbers are accepted.";
        return;
    }

    // Validate negative price

    if (price <= 0) {
        errorMessage.textContent =
            "Price must be greater than zero.";
        return;
    }

    // Validate discount range

    if (discount < 0 || discount > 100) {
        errorMessage.textContent =
            "Discount must be between 0 and 100%.";
        return;
    }

    // Call calculation function

    const result = calculateDiscount(price, discount);

    // Display results

    document.getElementById("finalPrice").textContent =
        formatCurrency(result.finalPrice);

    document.getElementById("originalPrice").textContent =
        formatCurrency(result.originalPrice);

    document.getElementById("savedAmount").textContent =
        formatCurrency(result.discountAmount);

    document.getElementById("appliedDiscount").textContent =
        result.discountPercentage + "%";

    document.getElementById("totalSavings").textContent =
        formatCurrency(result.discountAmount);

    // Show result section

    resultSection.classList.add("show");

});


// Reset Button Event

resetBtn.addEventListener("click", function () {

    priceInput.value = "";
    discountInput.value = "";

    errorMessage.textContent = "";

    resultSection.classList.remove("show");

    priceInput.focus();

});
