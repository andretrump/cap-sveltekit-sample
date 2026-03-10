import cds from "@sap/cds";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === "production";

const cdsMiddlewares = cds.middlewares as any;

if (isProd) {
  cds.on("bootstrap", async (app) => {
    // @ts-expect-error - handler.js is generated during build and only exists in production
    const { handler: svelteKitHandler } = await import("./ui/po-tracker/handler.js");
    app.use(...cdsMiddlewares.before, (req: any, res: any, next: any) => {
      if (req.path.startsWith("/odata") || req.path.startsWith("/rest")) {
        return next();
      }
      return svelteKitHandler(req, res, next);
    });
  });
}

if (!isProd) {
  cds.on("bootstrap", async (app) => {
    const projectRoot = path.join(__dirname, "..");
    const svelteAppDir = path.join(__dirname, "..", "app", "po-tracker");

    // Temporarily change cwd to Svelte app directory to initialize Vite correctly
    process.chdir(svelteAppDir);
    const vite = await (await import("vite")).createServer({
      root: svelteAppDir,
      logLevel: "info",
      server: {
        middlewareMode: {
          server: app as any,
        },
      },
    });
    process.chdir(projectRoot);

    // Wrap Vite's middleware to change and restore cwd after each request
    // and prepend with CAP before middlewares (for auth/user context in SSR)
    app.use("/app/po-tracker", ...cdsMiddlewares.before, (req: any, res: any, next: any) => {
      const originalCwd = process.cwd();
      process.chdir(svelteAppDir);

      const originalEnd = res.end;
      let cwdRestored = false;

      const restoreCwd = () => {
        if (!cwdRestored) {
          process.chdir(originalCwd);
          cwdRestored = true;
        }
      };

      res.end = function (this: any, ...args: any[]): any {
        restoreCwd();
        return originalEnd.apply(this, args as any);
      };

      res.on("finish", restoreCwd);
      res.on("close", restoreCwd);

      vite.middlewares(req, res, (err?: any) => {
        restoreCwd();
        next(err);
      });
    });
  });
}
