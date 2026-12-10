import { readFile, rm } from "node:fs/promises";

if (process.env.GITHUB_PAGES === "true") {
  const out = new URL("../out/", import.meta.url);
  const inactiveRoutes = ["crm"];
  const stories = await readFile(new URL("moving-stories.html", out), "utf8").catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return "";
  });
  if (!stories || stories.includes("NEXT_HTTP_ERROR_FALLBACK;404")) {
    inactiveRoutes.push("moving-stories");
  }
  for (const route of inactiveRoutes) {
    // Pages otherwise serves the generated not-found HTML at these friendly URLs with HTTP 200.
    await Promise.all([
      rm(new URL(`${route}.html`, out), { force: true }),
      rm(new URL(`${route}.txt`, out), { force: true }),
      rm(new URL(`${route}/`, out), { force: true, recursive: true }),
    ]);
  }
}
