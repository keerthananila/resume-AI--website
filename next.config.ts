import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ✅ Turbopack/Prisma bundle native binary error ah completely block panna idhu rumba mukkiyam
  serverExternalPackages: ["@prisma/client"],
};

export default nextConfig;