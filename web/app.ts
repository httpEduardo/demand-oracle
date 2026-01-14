const results = document.getElementById("results") as HTMLDivElement;
const simulateButton = document.getElementById("simulateButton") as HTMLButtonElement;

function renderResults(data: { mean: number; p50: number; p90: number }): void {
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
  const lambdaValue = parseFloat((document.getElementById("lambdaInput") as HTMLInputElement).value);
  const days = parseInt((document.getElementById("daysInput") as HTMLInputElement).value, 10);
  const runs = parseInt((document.getElementById("runsInput") as HTMLInputElement).value, 10);
  fetch("/api/simulate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lambda: lambdaValue, days, runs }),
  })
    .then((res) => res.json())
    .then((data) => renderResults(data));
});
