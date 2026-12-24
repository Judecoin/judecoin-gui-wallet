const presets = Object.freeze(
  ["node1.judecoin.pro", "node2.judecoin.pro"].map(host =>
    Object.freeze({ host, port: 443 })
  )
);

function remoteProtocol(daemon) {
  return Number(daemon.remote_port) === 443 ? "https://" : "http://";
}

function remoteAddress(daemon) {
  return remoteProtocol(daemon) + daemon.remote_host + ":" + Number(daemon.remote_port);
}

function migratePreset(daemon) {
  if (!daemon || Number(daemon.remote_port) !== 16061) return;
  const host = String(daemon.remote_host).toLowerCase();
  if (host === "node.judecoin.info") daemon.remote_host = presets[0].host;
  else if (!presets.some(node => node.host === host)) return;
  daemon.remote_port = 443;
}

module.exports = { presets, remoteProtocol, remoteAddress, migratePreset };
