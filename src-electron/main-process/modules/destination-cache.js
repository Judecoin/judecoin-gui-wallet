const fs = require("fs");
const crypto = require("crypto");

function available(storage) {
  return storage && storage.isEncryptionAvailable() &&
    (process.platform !== "linux" ||
      ["gnome_libsecret", "kwallet", "kwallet5", "kwallet6"].includes(storage.getSelectedStorageBackend?.()));
}

function writeCache(file, records, storage) {
  if (!available(storage)) return false;
  const ciphertext = storage.encryptString(JSON.stringify(records));
  const tmp = file + "." + crypto.randomBytes(12).toString("hex") + ".tmp";
  try {
    fs.writeFileSync(tmp, JSON.stringify({ version: 1, encrypted: ciphertext.toString("base64") }),
      { flag: "wx", mode: 0o600 });
    fs.renameSync(tmp, file);
    return true;
  } finally {
    if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
  }
}

function readCache(file, storage) {
  if (!fs.existsSync(file)) return {};
  if (!fs.lstatSync(file).isFile()) throw new Error("Invalid cache file");
  const input = JSON.parse(fs.readFileSync(file, "utf8"));
  const encrypted = input && input.version === 1;
  const records = encrypted
    ? JSON.parse(storage.decryptString(Buffer.from(input.encrypted, "base64")))
    : input;
  if (!records || typeof records !== "object" || Array.isArray(records) ||
      !Object.entries(records).every(([hash, entries]) =>
        /^[0-9a-f]{64}$/i.test(hash) && Array.isArray(entries) &&
        entries.every(entry => entry && typeof entry.address === "string"))) {
    throw new Error("Invalid destination records");
  }
  if (!encrypted) {
    try { writeCache(file, records, storage); }
    catch { /* Keep the original cache intact if migration fails. */ }
  }
  return records;
}

module.exports = { readCache, writeCache };
