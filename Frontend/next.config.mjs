// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     reactStrictMode: true,
//     images: {
//         remotePatterns: [
//           {
//             protocol: "https",
//             hostname: "markerplacemobileapp.s3.us-east-1.amazonaws.com",
//             port: "",
//             pathname: "/**",
//           },
//           {
//             protocol: "https",
//             hostname: "markerplacemobileapp.s3.amazonaws.com",
//             port: "",
//             pathname: "/**",
//           },
//         ],
//       },
// };

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "markerplacemobileapp.s3.us-east-1.amazonaws.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "markerplacemobileapp.s3.amazonaws.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
 
  async rewrites() {
    return [
      {
        source: "/s/:key",
        destination: "https://api.pearlstreets.com/s/:key",
      },
    ];
  },
};
 
export default nextConfig;
