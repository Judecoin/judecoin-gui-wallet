function integer(value, min, max) {
  return /^-?\d+$/.test(String(value)) && Number(value) >= min && Number(value) <= max;
}

function validRemoteHost(host) {
  if (typeof host !== "string" || host.length > 253) return false;
  const labels = host.split(".");
  if (/^[\d.]+$/.test(host)) {
    return labels.length === 4 && labels.every(part =>
      integer(part, 0, 255) && String(Number(part)) === part
    );
  }
  return labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

function validNodeSettings(config) {
  const daemon = config.daemons?.[config.app?.net_type];
  const wallet = config.wallet;
  if (!daemon || !wallet || !["local", "local_remote", "remote"].includes(daemon.type))
    return false;
  if (daemon.type !== "local" &&
      (!validRemoteHost(daemon.remote_host) || !integer(daemon.remote_port, 1, 65535)))
    return false;
  if (!integer(wallet.rpc_bind_port, 1024, 65535) ||
      !integer(wallet.log_level, 0, 4)) return false;
  if (daemon.type === "remote") return true;
  const ports = [wallet.rpc_bind_port, daemon.rpc_bind_port, daemon.p2p_bind_port];
  return ports.every(port => integer(port, 1024, 65535)) &&
    new Set(ports.map(Number)).size === ports.length &&
    integer(daemon.log_level, 0, 4) &&
    ["in_peers", "out_peers", "limit_rate_up", "limit_rate_down"]
      .every(key => integer(daemon[key], -1, 65535));
}

module.exports = { validNodeSettings };
