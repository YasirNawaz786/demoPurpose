async function loadCandles(timeframe = "1m") {
  try {
    const res = await fetch(
      `http://localhost:5000/api/market/candles/${timeframe}`
    );
    const candles = await res.json();
    console.log("Candles:", candles);

    // Abhi sirf console — later real chart draw hoga
  } catch (err) {
    console.error("Failed to load candles");
  }
}

loadCandles();
