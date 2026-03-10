import adapter from "@sveltejs/adapter-node";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

const isBuild = process.env.npm_lifecycle_event === "build";

/** @type {import("@sveltejs/kit").Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    alias: isBuild
      ? {}
      : {
          "#cds-models/*": "../../@cds-models/*",
        },
    paths: {
      base: isBuild ? "" : "/app/po-tracker",
    },
    adapter: adapter({
      out: "../../gen/srv/srv/ui/po-tracker",
    }),
    csrf: {
       // Just for demo purposes! In production specify the approuter's origin here
      trustedOrigins: ["*"]
    },
  },
};

export default config;
