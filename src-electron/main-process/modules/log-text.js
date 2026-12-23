function sanitizeLogText(value) {
  const text = String(value);
  // A secret may span multiple words, JSON fields or lines. Drop the whole entry.
  if (/(?:mnemonic|seed|passphrase|password|secret|(?:private|spend|view)[ _-]?key|rpc-login)/i.test(text)) {
    return "[REDACTED]";
  }
  return text
    .replace(/\b[a-f0-9]{64}\b/gi, "[REDACTED]")
    .replace(/C:\\Users\\[^\\\s]+/gi, "C:\\Users\\[REDACTED]")
    .replace(/\/Users\/[^/\s]+/g, "/Users/[REDACTED]")
    .replace(/\/home\/[^/\s]+/g, "/home/[REDACTED]")
    .slice(0, 16384);
}

module.exports = sanitizeLogText;
