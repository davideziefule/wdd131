
/* =========================
   PRODUCT DATA
========================= */
const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

/* =========================
   POPULATE PRODUCT SELECT
========================= */
const productSelect = document.querySelector("#product");

products.forEach(product => {
    const option = document.createElement("option");

    option.value = product.id;
    option.textContent = product.name;

    productSelect.appendChild(option);
});

/* =========================
   SUBMISSION ID
========================= */
const form = document.querySelector("form");

form.addEventListener("submit", () => {
    const submissionId = Date.now().toString();

    const input = document.createElement("input");
    input.type = "hidden";
    input.name = "submissionId";
    input.value = submissionId;

    form.appendChild(input);
});

/* =========================
   FOOTER YEAR
========================= */
const currentYear = document.querySelector("#currentyear");

currentYear.textContent = new Date().getFullYear();
