// Use the system's local clock, independent of wallet language and 12-hour preferences.
const pad = value => String(value).padStart(2, "0");

function clock(date, seconds) {
  const time = pad(date.getHours()) + ":" + pad(date.getMinutes());
  return seconds ? time + ":" + pad(date.getSeconds()) : time;
}

function formatLocalTime(timestamp) {
  const date = new Date(timestamp);
  if (!Number.isFinite(timestamp) || !Number.isFinite(date.getTime())) return "—";
  return clock(date, true);
}

function formatLocalDateTime(timestamp, seconds = false) {
  const date = new Date(timestamp);
  if (!Number.isFinite(timestamp) || !Number.isFinite(date.getTime())) return "—";
  const day = [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join("-");
  return day + " " + clock(date, seconds);
}

module.exports = { formatLocalTime, formatLocalDateTime };
