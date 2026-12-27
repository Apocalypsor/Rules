// type=dns，argument 为家里路由器 IP（回环服务器就在路由器上）
// 在家返回路由器内网地址，在外走正常 DNS。不返回 ttl，避免切换网络后仍用缓存的内网地址。

$done($network.v4?.primaryRouter === $argument ? { address: $argument } : {});
