
// SPLASH PAYMENT PAGE

const paymentContact = document.getElementById("paymentContact");
const paymentAddress = document.getElementById("paymentAddress");
const paymentTotal = document.getElementById("paymentTotal");
const paymentPhone = document.getElementById("paymentPhone");
const paymentStatus = document.getElementById("paymentStatus");
const makePayment = document.getElementById("makePayment");
const cardFields = document.getElementById("cardPaymentFields");

// SAFELY READ SAVED DATA

function readSaved(storage, key) {
  try {
    return JSON.parse(storage.getItem(key) || "null");
  } catch {
    return null;
  }
}

const shippingInfo = readSaved(
  sessionStorage,
  "splashCheckoutShipping"
);

const shippingMethod = readSaved(
  sessionStorage,
  "splashShippingMethod"
);

const selectedProduct = readSaved(
  localStorage,
  "splashSelectedProduct"
);

// DISPLAY CONTACT AND ADDRESS

if (shippingInfo) {
  paymentContact.textContent = shippingInfo.phone || "";

  paymentAddress.textContent = [
    shippingInfo.address,
    shippingInfo.apartment,
    shippingInfo.state,
    shippingInfo.country
  ].filter(Boolean).join(", ");

  paymentPhone.value = shippingInfo.phone || "";
} else {
  paymentContact.textContent = "Not provided";
  paymentAddress.textContent = "Not provided";
}

// CALCULATE TOTAL

const productPrice = Number(selectedProduct?.price) || 0;
const quantity = Number(selectedProduct?.quantity) || 1;
const shippingPrice = Number(shippingMethod?.price) || 0;

const total = productPrice * quantity + shippingPrice;

paymentTotal.textContent = total.toLocaleString("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

// PAYMENT METHOD SELECTION

const paymentMethods = document.querySelectorAll(
  'input[name="paymentMethod"]'
);

paymentMethods.forEach(method => {
  method.addEventListener("change", () => {
    cardFields.hidden = method.value !== "card";
  });
});

// MAKE PAYMENT

makePayment.addEventListener("click", () => {
  if (!shippingInfo || !selectedProduct || !shippingMethod) {
    paymentStatus.textContent =
      "Checkout information is incomplete. Please return to the previous steps.";
    return;
  }

  const selectedMethod = document.querySelector(
    'input[name="paymentMethod"]:checked'
  ).value;

  const customsCode = document.getElementById("customsCode").value.trim();

  const checkoutSummary = {
    product: selectedProduct,
    shipping: shippingInfo,
    shippingMethod,
    customsCode,
    paymentMethod: selectedMethod,
    total
  };

  // Save non-sensitive checkout details only.
  sessionStorage.setItem(
    "splashPaymentDraft",
    JSON.stringify(checkoutSummary)
  );

  paymentStatus.textContent =
    "Checkout details saved. Secure payment processing is not connected yet.";
});
