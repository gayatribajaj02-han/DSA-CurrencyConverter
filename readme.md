**DSA-CurrencyConverter**

---

 **💱 Currency Converter with History (HTML \+ CSS \+ JavaScript — Stack & Queue)**  
 A simple web application that converts amounts between currencies and keeps a session history of conversions. It demonstrates real-world use of **Stack** (undo) and **Queue** (history) data structures implemented in JavaScript.

🧠 **Features**  
 ✅ Clean web UI with dropdowns for “From” and “To” currencies  
 ✅ Instant conversion using predefined exchange rates (or can be wired to live API)  
 ✅ **History** (Queue) — shows last N conversions in FIFO order  
 ✅ **Undo** (Stack) — remove the last conversion (LIFO)  
 ✅ Save and display results with formatted output (amounts to 2 decimal places)  
 ✅ Easily extendable to support live rates and persistent storage (LocalStorage / backend)  
 ✅ Responsive, easy to demonstrate during viva

📸 **Example**

| Numeric Input (Example) | Operation | Result |
| ----- | ----- | ----- |
| From: INR → To: USD, Amount: 1000 | Convert | 1000 INR \= 12.05 USD |
| From: USD → To: EUR, Amount: 50 | Convert | 50 USD \= 45.50 EUR |
| History (Queue) | 1\) 1000 INR → 12.05 USD 2\) 50 USD → 45.50 EUR | **—** |
| Undo (Stack) | Undo last | removes `50 USD → 45.50 EUR` from history |

⚙️ **How It Works (plain & clear)**

**Mapping / Data**

* The app keeps a small Javascript object of conversion rates (example):

`const rates = {`  
  `"USD": { "INR": 83, "EUR": 0.91, "GBP": 0.78 },`  
  `"INR": { "USD": 1/83, "EUR": 1/91, "GBP": 1/105 },`  
  `// ...`  
`};`

(You can replace this with live API values later — e.g., from exchangeratesapi.io or Open Exchange Rates.)

**User Flow**

1. User selects **From currency** and **To currency** from dropdowns.

2. User types **Amount** and clicks **Convert**.

3. App looks up `rate = rates[from][to]` then computes `result = amount * rate`.

4. The conversion object `{from, to, amount, result}` is:

   * **pushed** onto a **stack** (for undo), and

   * **enqueued** into a **queue** (for history display).

5. The UI updates: shows result text and refreshes the history list (queue order).

6. If user clicks **Undo**, the app **pops** off the stack and removes the corresponding item from the queue (or updates history accordingly).

