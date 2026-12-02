
const toggle = document.getElementById("billingToggle");

const amounts = document.querySelectorAll(".amount");
const billedTexts = document.querySelectorAll(".billed");

toggle.addEventListener("click", function () {

    toggle.classList.toggle("active");

    const isYearly = toggle.classList.contains("active");

    toggle.setAttribute("aria-pressed", isYearly);

    amounts.forEach(function (amount) {

        const monthlyPrice = amount.dataset.monthly;
        const yearlyPrice = amount.dataset.yearly;

        amount.textContent = isYearly
            ? yearlyPrice
            : monthlyPrice;

    });

    billedTexts.forEach(function (text) {

        text.textContent = isYearly
            ? "Billed annually"
            : "Billed monthly";

    });

});
