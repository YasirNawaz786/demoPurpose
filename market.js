const chart = document.getElementById("chart");
const title = document.getElementById("marketTitle");
let currentMarket = null;
let currentTF = "1m";

const markets = [
  { id: "BTCUSDT", name: "Bitcoin" },
  { id: "ETHUSDT", name: "Ethereum" },
  { id: "XAUUSD", name: "Gold" }
];

// Render market list
const marketList = document.getElementById("marketList");
markets.forEach(m => {
  const li = document.createElement("li");
  li.innerText = m.name;
  li.className = "p-2 bg-gray-700 rounded cursor-pointer";
  li.onclick = () => loadMarket(m);
  marketList.appendChild(li);
});

// Timeframe buttons
document.querySelectorAll(".tf-btn").forEach(btn => {
  btn.onclick = () => {
    currentTF = btn.dataset.tf;
    if (currentMarket) fetchCandles();
  };
});

// Load market
function loadMarket(market) {
  currentMarket = market;
  title.innerText = market.name + " (" + currentTF + ")";
  fetchCandles();
}

// Candle fetch (API-ready)
async function fetchCandles() {
  chart.innerHTML = "";

  try {
    // 🔁 FUTURE API PLACE
    // const res = await fetch(`API_URL?symbol=${currentMarket.id}&tf=${currentTF}`);
    // const candles = await res.json();

    const candles = generateMockCandles(currentTF);

    candles.forEach(c => {
      const candle = document.createElement("div");
      candle.style.height = c.height + "px";
      candle.className = c.type === "up" ? "w-2 bg-green-400" : "w-2 bg-red-500";
      chart.appendChild(candle);
    });

  } catch (err) {
    console.error("Candle error:", err);
    chart.innerHTML = "<p>Error loading chart</p>";
  }
}

// Mock candles (CLIENT INTERVAL LOGIC)
function generateMockCandles(tf) {
  let count = 30;

  if (tf === "15m") count = 10;
  if (tf === "30m") count = 8;
  if (tf === "1h") count = 6;
  if (tf === "1d") count = 4;

  return Array.from({ length: count }).map(() => ({
    height: Math.floor(Math.random() * 100) + 20,
    type: Math.random() > 0.5 ? "up" : "down"
  }));
}
