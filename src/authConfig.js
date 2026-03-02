export const msalConfig = {
  auth: {
    clientId: "730620ef-9bd8-4db9-9443-5e08403821ac",
    authority: "https://login.microsoftonline.com/5501edf8-56e7-47c5-8cde-a3f87fe1ec0d",
    redirectUri:
      window.location.hostname === "localhost"
        ? "http://localhost:3000"
        : "https://hr123321.netlify.app",
  },
};

export const loginRequest = {
  scopes: ["Files.ReadWrite", "User.Read"],
};
