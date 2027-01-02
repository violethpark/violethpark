import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "about-violethpark-com",
    compatibilityDate: "2027-01-02",
    workersDev: false,
    previewUrls: false,
    domains: ["about.violethpark.com"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true },
      issues: { enabled: true },
    },
  },
});
