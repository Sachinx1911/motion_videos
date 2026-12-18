// usage: node stills.mjs <index.html> <outdir> t1 t2 ...
import path from "node:path";
const R = "C:/Users/Sachin Laptop/.cache/doorlessai/explainer-video";
const { startStaticServer, REPO_ROOT } = await import("file:///" + R + "/core/render/server.mjs");
const { launchHeadlessBrowser, resolveTargetUrl } = await import("file:///" + R + "/core/render/browser.mjs");
const [html, outDir, ...ts] = process.argv.slice(2);
const res = resolveTargetUrl(html, "", REPO_ROOT);
const srv = await startStaticServer({ extraMount: res.extraMount });
const br = await launchHeadlessBrowser();
const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = []; pg.on("pageerror", e => errs.push(String(e))); pg.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
await pg.goto(`${srv.baseUrl}${res.urlPath}?aspect=9:16&capture=1`);
await pg.waitForFunction(() => window.READY === true && typeof window.seekTo === "function", null, { timeout: 60000 }).catch(e => errs.push("READY timeout"));
for (const t of ts) {
  await pg.evaluate(s => window.seekTo(s), Number(t));
  const cv = await pg.$("canvas");
  await cv.screenshot({ path: path.join(outDir, `t${String(t).padStart(5, "0")}.png`) });
}
console.log(errs.slice(0, 8).join("\n") || "ok");
await br.close(); srv.server?.close?.(); process.exit(0);
