// src/routes/analyticsRouter.ts
import { Router, Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { db } from "../config/firebase.ts";
import { promises as fsp } from "node:fs";
import path from "node:path";

function realIp(req: Request) {
    const cf = req.headers["cf-connecting-ip"] as string | undefined;
    if (cf) return cf;
    const xff = (req.headers["x-forwarded-for"] as string | undefined)
        ?.split(",")[0]
        ?.trim();
    let ip = xff || req.socket.remoteAddress || (req as any).ip || "";
    if (ip.startsWith("::ffff:")) ip = ip.slice(7);
    if (ip === "::1") ip = "127.0.0.1";
    return ip;
}



const LOG_DIR = process.env.LOG_DIR || path.join(process.cwd(), "logs");
const shouldLogToFile = process.env.LOG_TO_FILE === "1" || process.env.NODE_ENV !== "production";

function dayFile(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return path.join(LOG_DIR, `hits-${y}-${m}-${dd}.ndjson`);
}



export const analyticsRouter = Router();

analyticsRouter.use(
    rateLimit({
        windowMs: 60_000,
        max: 240,
        standardHeaders: true,
        keyGenerator: (req) => realIp(req as Request),
    })
);

analyticsRouter.post("/", async (req: Request, res: Response) => {
    if (req.headers["dnt"] === "1") return res.status(204).end();

    const record = {
        ts: new Date().toISOString(),
        type: req.body?.type ?? "page_view",
        ip: realIp(req),
        ref: req.body?.ref ?? null,
        path: req.body?.path ?? null,
        utm: req.body?.utm ?? null,
        client: req.body?.client ?? null,
        geo: req.body?.geo ?? { status: "not_requested" },
        ua: req.headers["user-agent"] || null,
        lang: req.headers["accept-language"] || null,
    };

   if (shouldLogToFile) {
    try {
      await fsp.mkdir(LOG_DIR, { recursive: true });
      await fsp.appendFile(dayFile(), JSON.stringify(record) + "\n", "utf8");
    } catch (e) {
      console.error("analytics_file_write_error", e);
    }
  }


    try {
        console.log(record);
        await db.collection("analytics_events").add(record);
    } catch (e) {
        console.error("analytics_write_error", e);
    }
    return res.status(204).end();
});

analyticsRouter.get("/health", (_req, res) =>
    res.status(200).json({ ok: true })
);
