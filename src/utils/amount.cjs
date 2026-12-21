const scale = 1000000000n;

function parseAmount(input) {
  if (typeof input !== "string" && typeof input !== "number") return null;
  const text = String(input).trim();
  if (!/^(?:\d{1,16}(?:\.\d{0,9})?|\.\d{1,9})$/.test(text)) return null;
  const [whole, fraction = ""] = text.split(".");
  const atomic = BigInt(whole || "0") * scale + BigInt(fraction.padEnd(9, "0"));
  if (atomic <= 0n || atomic > Number.MAX_SAFE_INTEGER) return null;
  return Number(atomic);
}

function formatAmount(atomic) {
  if (!Number.isSafeInteger(atomic) || atomic < 0) throw new RangeError("Invalid atomic amount");
  const value = BigInt(atomic);
  const fraction = String(value % scale).padStart(9, "0").replace(/0+$/, "");
  return String(value / scale) + (fraction ? "." + fraction : "");
}

function displayAmount(atomic, locale) {
  if (!Number.isSafeInteger(atomic)) return "—";
  const [whole, fraction] = formatAmount(Math.abs(atomic)).split(".");
  const number = new Intl.NumberFormat(locale);
  const decimal = number.formatToParts(1.1).find(part => part.type === "decimal").value;
  return (atomic < 0 ? "-" : "") + number.format(Number(whole)) +
    (fraction ? decimal + fraction : "");
}

function confirmationTotals(amounts, fees) {
  const sum = values => values.reduce((a, b) => a + BigInt(b), 0n);
  const value = n => {
    const fraction = String(n % scale).padStart(9, "0").replace(/0+$/, "");
    return String(n / scale) + (fraction ? "." + fraction : "");
  };
  const amount = sum(amounts);
  const fee = sum(fees);
  return { totalAmount: value(amount), totalFees: value(fee), debit: value(amount + fee) };
}

module.exports = { parseAmount, formatAmount, displayAmount, confirmationTotals };
