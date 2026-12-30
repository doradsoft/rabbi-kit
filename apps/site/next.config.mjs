/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  transpilePackages: ["@rabbi-kit/react", "@rabbi-kit/core"],
};
export default config;
