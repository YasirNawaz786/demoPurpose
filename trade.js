const openInput = document.getElementById("openPrice");
const currentInput = document.getElementById("currentPrice");
const lotsInput = document.getElementById("lots");
const multiplierInput = document.getElementById("multiplier");
const resultEl = document.getElementById("result");
const table = document.getElementById("tradeTable");

let runningTrades = [];

document.getElementById("buyBtn").onclick = () => openTrade("BUY");
document.getElementById("sellBtn").onclick = () => openTrade("SELL");

function openTrade(type) {
  const open = parseFloat(openInput.value);
  const lots = parseFloat(lotsInput.value);
  const multiplier = parseFloat(multiplierInput.value);

  if (!open || !lots || !multiplier) {
    alert("Fill all fields");
    return;
  }

  runningTrades.push({
    id: Date.now(),
    type,
    open,
    lots,
    multiplier,
    current: open
  });

  renderTrades();
}

// Update current price input live
currentInput.addEventListener("input", () => {
  runningTrades.forEach(t => t.current = parseFloat(currentInput.value));
  renderTrades();
});

function renderTrades() {
  table.innerHTML = "";

  runningTrades.forEach(trade => {
    let diff = trade.type === "BUY"
      ? trade.current - trade.open
      : trade.open - trade.current;

    const pnl = diff * trade.lots * trade.multiplier;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${trade.type}</td>
      <td>${trade.open}</td>
      <td>${trade.current}</td>
      <td style="color:${pnl >= 0 ? 'lime' : 'red'}">
        ${pnl.toFixed(2)}
      </td>
      <td>
        <button onclick="closeTrade(${trade.id})"
          class="bg-yellow-500 px-2 rounded">
          Close
        </button>
      </td>
    `;
    table.appendChild(row);
  });
}

window.closeTrade = async function (id) {
  const trade = runningTrades.find(t => t.id === id);

  try {
    await fetch("http://localhost:5000/api/trade/close", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(trade)
    });

    runningTrades = runningTrades.filter(t => t.id !== id);
    renderTrades();

    alert("Trade closed & saved");

  } catch (error) {
    alert("Error saving trade");
  }
};

