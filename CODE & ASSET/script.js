document.addEventListener("DOMContentLoaded", () => {

    const orderForm =
        document.getElementById("orderForm");

    const nameInput =
        document.getElementById("name");

    const emailInput =
        document.getElementById("email");

    const productSelect =
        document.getElementById("product");

    const serviceSelect =
        document.getElementById("service");

    const paymentRadio =
        document.querySelectorAll('input[name="payment"]');

    const addonChecks =
        document.querySelectorAll(".addonCheck");

    const termsCheckbox =
        document.getElementById("terms");

    const errorMssg =
        document.getElementById("errorMssg");

    const productSummary =
        document.getElementById("productSummary");

    const serviceSummary =
        document.getElementById("serviceSummary");

    const addonSummary =
        document.getElementById("addonSummary");

    const totalSummary =
        document.getElementById("totalSummary");

    function formatRupiah(number) {
        return "Rp" +
            number.toLocaleString("id-ID");
    }

    function updateSummary() {
        let total = 0;
        if (productSelect.value !== "") {
            const productName =
                productSelect.options[
                    productSelect.selectedIndex
                ].text;

            const productPrice =
                Number(productSelect.value);
            productSummary.textContent =
                productName;
            total += productPrice;
        }

        else {
            productSummary.textContent =
                "Not selected yet";
        }

        if (serviceSelect.value !== "") {
            const serviceName =
                serviceSelect.options[
                    serviceSelect.selectedIndex
                ].text;

            const servicePrice =
                Number(serviceSelect.value);
            serviceSummary.textContent =
                serviceName;
            total += servicePrice;
        }

        else {
            serviceSummary.textContent =
                "Not selected yet";
        }

        let addonList = [];
        addonChecks.forEach((addon) => {
            if (addon.checked) {
                const addonName =
                    addon.parentElement
                        .innerText
                        .trim();

                const addonPrice =
                    Number(addon.value);
                addonList.push(addonName);
                total += addonPrice;
            }

        });

        if (addonList.length > 0) {
            addonSummary.textContent =
                addonList.join(", ");
        }

        else {
            addonSummary.textContent =
                "None";
        }

        totalSummary.textContent =
            formatRupiah(total);
    }

    function showError(input, message) {

        removeError(input);

        input.classList.add("inputError");

        const errorText =
            document.createElement("p");

        errorText.classList.add("errorText");

        errorText.innerHTML =
            "❗ " + message;

        input.parentElement.appendChild(errorText);
    }

    function removeError(input) {
        input.classList.remove("inputError");
        const error =
            input.parentElement.querySelector(".errorText");

        if (error) {
            error.remove();
        }
    }

    paymentRadio.forEach((radio) => {
        radio.addEventListener(
            "change",
            () => {
                const paymentError =
                    document.querySelector(".paymentError");
                if (paymentError) {
                    paymentError.remove();
                }
            }
        );
    });

    termsCheckbox.addEventListener(
        "change",
        () => {
            if (termsCheckbox.checked) {
                errorMssg.textContent = "";
            }
        }
    );

    productSelect.addEventListener(
        "change",
        updateSummary
    );

    serviceSelect.addEventListener(
        "change",
        updateSummary
    );

    addonChecks.forEach((addon) => {
        addon.addEventListener(
            "change",
            updateSummary
        );
    });

    nameInput.addEventListener(
        "input",
        () => {
            if (nameInput.value.trim() !== "") {
                removeError(nameInput);
            }
        }
    );

    emailInput.addEventListener(
        "input",
        () => {
            if (emailInput.value.trim() !== "") {
                removeError(emailInput);
            }
        }
    );

    productSelect.addEventListener(
        "change",
        () => {
            if (productSelect.value !== "") {
                removeError(productSelect);
            }
        }
    );

    serviceSelect.addEventListener(
        "change",
        () => {
            if (serviceSelect.value !== "") {
                removeError(serviceSelect);
            }
        }
    );

    orderForm.addEventListener(
        "submit",
        (event) => {
            event.preventDefault();
            errorMssg.textContent = "";
            removeError(nameInput);
            removeError(emailInput);
            removeError(productSelect);
            removeError(serviceSelect);
            const oldPaymentError =
                document.querySelector(".paymentError");
            if (oldPaymentError) {
                oldPaymentError.remove();
            }

            let isValid = true;

            if (
                nameInput.value.trim().length < 3
            ) {

                showError(
                    nameInput,
                    "Full name must contain at least 3 characters."
                );

                isValid = false;
            }

            if (
                !emailInput.value.includes("@")
            ) {
                showError(
                    emailInput,
                    "Email must contain @ symbol."
                );

                isValid = false;
            }

            else if (
                !emailInput.value.includes(".")
            ) {

                showError(
                    emailInput,
                    "Email must contain a domain like .com"
                );

                isValid = false;

            }

            if (
                productSelect.value === ""
            ) {

                showError(
                    productSelect,
                    "Please select a product."
                );

                isValid = false;
            }

            if (
                serviceSelect.value === ""
            ) {

                showError(
                    serviceSelect,
                    "Please select a service option."
                );

                isValid = false;
            }

            const selectedPayment =
                document.querySelector(
                    'input[name="payment"]:checked'
                );

            if (!selectedPayment) {
                const paymentGroup =
                    document.querySelector(".radioGroup");

                const paymentError =
                    document.createElement("p");

                paymentError.classList.add("paymentError");

                paymentError.innerHTML =
                    "❗ Please select a payment method.";

                paymentGroup.parentElement.appendChild(
                    paymentError
                );

                isValid = false;
            }

            if (
                !termsCheckbox.checked
            ) {
                errorMssg.innerHTML =
                    "❗ You must agree to the terms and conditions.";

                errorMssg.classList.add("termsError");

                isValid = false;
            }

            if (!isValid) {
                alert(
                    "Please correct the required fields before submitting your order."
                );
            }

            if (isValid) {
                const confirmSubmit =
                    confirm(
                        "Are you sure you want to submit this order?"
                    );

                if (confirmSubmit) {
                    alert(
                        "Your order has been submitted successfully!"
                    );

                    orderForm.reset();

                    productSummary.textContent =
                        "Not selected yet";

                    serviceSummary.textContent =
                        "Not selected yet";

                    addonSummary.textContent =
                        "None";

                    totalSummary.textContent =
                        "Rp0";

                    errorMssg.textContent = "";
                }

                else {
                    alert(
                        "Order submission has been cancelled."
                    );
                }
            }
        }
    );

    updateSummary();

});