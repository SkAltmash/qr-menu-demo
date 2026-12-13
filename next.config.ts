import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  // A phone scanning a localhost QR needs the dev machine's Wi-Fi address.
  const lan = phase === PHASE_DEVELOPMENT_SERVER
    ? Object.entries(networkInterfaces())
        .filter(([name]) => /^(en|eth|wl|wi-fi)/i.test(name))
        .flatMap(([, addresses]) => addresses)
        .find(ip => ip?.family === "IPv4" && !ip.internal)?.address
    : undefined;
  return {
    devIndicators: false,
    allowedDevOrigins: lan ? [lan] : [],
    env: { NEXT_PUBLIC_DEMO_LAN: lan || "" },
    experimental: { agentFeedback: true },
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
  };
}
