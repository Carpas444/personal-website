import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/about-me", destination: "/#sobre", permanent: true },
      { source: "/my-projects", destination: "/#projetos", permanent: true },
      { source: "/contact-me", destination: "/#contacto", permanent: true },
      {
        source: "/myCV.pdf",
        destination: "/Afonso%20Carpinteiro.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
