// --- Stack and Queue Implementation ---
let stack = [];  // For Undo (LIFO)
let queue = [];  // For History (FIFO)

// --- Currency Conversion Rates ---
const rates = {
  "USD": { "INR": 83, "EUR": 0.91, "GBP": 0.78 },
  "INR": { "USD": 1/83, "EUR": 1/91, "GBP": 1/105 },
  "EUR": { "INR": 91, "USD": 1.09, "GBP": 0.86 },
  "GBP": { "INR": 105, "USD": 1.28, "EUR": 1.16 }
};

// --- Function: Convert Currency ---
function convertCurrency() {
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const resultBox = document.getElementById("resultBox");

  if (isNaN(amount) || amount <= 0) {
    resultBox.innerHTML = "⚠️ Please enter a valid amount!";
    return;
  }

  if (from === to) {
    resultBox.innerHTML = "⚠️ Both currencies are same!";
    return;
  }

  const rate = rates[from][to];
  const result = (amount * rate).toFixed(2);

  // Display result
  resultBox.innerHTML = `${amount} ${from} = <strong>${result} ${to}</strong>`;

  // Save conversion (for Stack & Queue)
  const conversion = { from, to, amount, result };
  stack.push(conversion);
  queue.push(conversion);

  updateHistory();
}

// --- Function: Undo Last Conversion (Stack Pop) ---
function undoConversion() {
  const resultBox = document.getElementById("resultBox");

  if (stack.length === 0) {
    resultBox.innerHTML = "⚠️ No conversion to undo!";
    return;
  }

  const last = stack.pop();
  queue.pop(); // remove last from history too

  resultBox.innerHTML = `❌ Undone last conversion: ${last.amount} ${last.from} → ${last.result} ${last.to}`;
  updateHistory();
}

// --- Function: Update Conversion History (Queue Display) ---
function updateHistory() {
  const historyList = document.getElementById("historyList");
  historyList.innerHTML = "";

  queue.forEach((conv, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}) ${conv.amount} ${conv.from} → ${conv.result} ${conv.to}`;
    historyList.appendChild(li);
  });
}
