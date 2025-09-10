module.exports = {
  apps: [
    {
      name: "Marketplace-Front-End",
      script: "npm",
      args: "run start", // Uses "start" instead of "dev"
      watch: false, // Set to false for production
      env: {
        NODE_ENV: "production",
        PORT: 7002, // Ensure this port matches your script
      },
    },
  ],
};