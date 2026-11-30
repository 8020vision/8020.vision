/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The MasterCal case study briefly lived at /work/calmaster.
    return [{ source: '/work/calmaster', destination: '/work/mastercal', permanent: true }]
  },
}

module.exports = nextConfig
