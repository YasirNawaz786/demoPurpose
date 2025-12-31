async function loadHistory() {
  try {
    const res = await fetch("http://localhost:5000/api/trade/history");
    const trades = await res.json();

    const tbody = document.getElementById("historyBody");
    tbody.innerHTML = "";

    trades.forEach(trade => {
      const pl =
        trade.type === "BUY"
          ? (trade.current - trade.open) * trade.lots * trade.multiplier
          : (trade.open - trade.current) * trade.lots * trade.multiplier;

      const row = document.createElement("tr");
      row.className = "border-t border-slate-700";

      row.innerHTML = `
        <td class="p-2">${trade.type}</td>
        <td class="p-2">${trade.open}</td>
        <td class="p-2">${trade.current}</td>
        <td class="p-2">${trade.lots}</td>
        <td class="p-2">${trade.multiplier}</td>
        <td class="p-2 ${pl >= 0 ? "text-green-400" : "text-red-400"}">
          ${pl.toFixed(2)}
        </td>
        <td class="p-2">${new Date(trade.closedAt).toLocaleString()}</td>
      `;

      tbody.appendChild(row);
    });

  } catch (err) {
    alert("Failed to load trade history");
  }
}

loadHistory();
