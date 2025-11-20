import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
  manifest_version: 3,
  name: "Insta reels counter",
  description:
    "count how much reels you have watched so far, limit no of reels per day and more",
  version: "1",
  action: {
    default_popup: "index.html",
  },
  content_scripts: [
    {
      js: ["src/scripts/content.js"],
      matches: ["https://www.instagram.com/reels/*"],
    },
  ],
  permissions: ["storage", "alarms"],
  background: {
    service_worker: "src/background/background.js",
  },
});
