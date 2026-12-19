// Wallet estimates only. The daemon supplies the actual block heights.
const BLOCK_SECONDS = 180;

function estimateUnlockDays(unlockHeight, currentHeight) {
  return Math.ceil(Math.max(0, unlockHeight - currentHeight) * BLOCK_SECONDS / 86400);
}

function payoutDuration(blocks) {
  const seconds = Math.max(0, blocks) * BLOCK_SECONDS;
  if (seconds >= 86400) return ["day", seconds / 86400];
  if (seconds >= 3600) return ["hour", seconds / 3600];
  return ["minute", seconds / 60];
}

module.exports = { BLOCK_SECONDS, estimateUnlockDays, payoutDuration };
