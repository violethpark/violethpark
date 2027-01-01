import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "about-violethpark-com",
    compatibilityDate: "2027-01-02",
    workersDev: true,
    assets: {
      htmlHandling: "auto-trailing-slash",
    },
  },
});
