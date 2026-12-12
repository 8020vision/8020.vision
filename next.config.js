/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The MasterCal case study briefly lived at /work/calmaster.
    return [
      { source: '/work/calmaster', destination: '/work/mastercal', permanent: true },
      // Events and Sound pages were retired in the rebrand.
      { source: '/events', destination: '/', permanent: false },
      { source: '/sound', destination: '/', permanent: false },
    ]
  },
}

module.exports = nextConfig
