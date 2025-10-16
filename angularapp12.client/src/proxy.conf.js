const PROXY_CONFIG = [
  {
    context: [
      "/Document"
    ],
    target: "https://localhost:7071",
    secure: false,
  }
];

module.exports = PROXY_CONFIG;
