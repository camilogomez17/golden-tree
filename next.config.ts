import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/preguntas-frecuentes", destination: "/#preguntas-frecuentes", permanent: true }];
  },
};

export default nextConfig;
