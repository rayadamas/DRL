/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    dirs: ["app", "components", "context", "lib"],
  },
  // Default 60s is too tight when the machine is under load during "Collecting page data"
  staticPageGenerationTimeout: 180,
  // Mix files are cached for a year: replace one by giving it a new file name.
  async headers() {
    return [
      {
        source: "/mixes/:file*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
