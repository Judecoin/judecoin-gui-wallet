const assert = require("node:assert/strict");
const { formatLocalTime, formatLocalDateTime } = require("../src/utils/local-time.cjs");

const original = process.env.TZ;
try {
  for (const [zone, iso, expected] of [
    ["Asia/Shanghai", "2026-12-17T16:05:09Z", "2026-12-18 00:05:09"],
    ["America/New_York", "2026-12-17T16:05:09Z", "2026-12-17 11:05:09"],
    ["America/New_York", "2026-07-17T16:05:09Z", "2026-07-17 12:05:09"],
    ["America/New_York", "2026-03-08T06:59:59Z", "2026-03-08 01:59:59"],
    ["America/New_York", "2026-03-08T07:00:00Z", "2026-03-08 03:00:00"],
    ["America/Los_Angeles", "2026-01-01T07:59:59Z", "2025-12-31 23:59:59"],
    ["Asia/Kathmandu", "2026-12-18T08:00:00Z", "2026-12-18 13:45:00"]
  ]) {
    process.env.TZ = zone;
    const timestamp = Date.parse(iso);
    assert.equal(formatLocalTime(timestamp), expected.slice(11));
    assert.equal(formatLocalDateTime(timestamp), expected.slice(0, 16));
    assert.equal(formatLocalDateTime(timestamp, true), expected);
  }
  for (const invalid of [undefined, null, NaN, Infinity, 1e20]) {
    assert.equal(formatLocalTime(invalid), "—");
    assert.equal(formatLocalDateTime(invalid), "—");
  }
} finally {
  if (original === undefined) delete process.env.TZ;
  else process.env.TZ = original;
}
console.log("Local 24-hour time, midnight, noon, date rollover and daylight saving checks passed");
