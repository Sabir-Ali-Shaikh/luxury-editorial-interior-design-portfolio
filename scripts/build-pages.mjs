import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const repository = process.env.GITHUB_REPOSITORY ?? "Sabir-Ali-Shaikh/luxury-editorial-interior-design-portfolio";
const [owner, name] = repository.split("/");
if (!owner || !name) throw new Error("Expected GITHUB_REPOSITORY in owner/repository format.");

const host = owner.toLowerCase() + ".github.io";
const basePath = name.toLowerCase() === host ? "" : "/" + name;
const build = spawnSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_PUBLIC_PAGES_BASE_PATH: basePath,
    NEXT_PUBLIC_PAGES_PREVIEW: "true",
    PAGES_SITE_URL: "https://" + host + basePath + "/",
  },
});
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

// GitHub Pages must serve Next's _next directory unchanged.
writeFileSync("out/.nojekyll", "");
