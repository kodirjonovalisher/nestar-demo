import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    // reset.scss uses $font but is imported on its own in _app.tsx,
    // so make the shared variables available to every scss entry file.
    loadPaths: [path.join(import.meta.dirname, "scss")],
    additionalData: `@use "variables" as *;\n`,
  },
};

export default nextConfig;
