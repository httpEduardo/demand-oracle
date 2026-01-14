"use strict";
const results = document.getElementById("results");
const simulateButton = document.getElementById("simulateButton");
function renderResults(data) {
    results.innerHTML = "";
    const items = [
        `Mean demand: ${data.mean}`,
        `P50 demand: ${data.p50}`,
        `P90 demand: ${data.p90}`,
    ];
    items.forEach((text) => {
        const card = document.createElement("div");
        card.className = "result-card";
        card.textContent = text;
        results.appendChild(card);
    });
}
simulateButton.addEventListener("click", () => {
    const lambdaValue = parseFloat(document.getElementById("lambdaInput").value);
    const days = parseInt(document.getElementById("daysInput").value, 10);
    const runs = parseInt(document.getElementById("runsInput").value, 10);
    fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lambda: lambdaValue, days, runs }),
    })
        .then((res) => res.json())
        .then((data) => renderResults(data));
});
