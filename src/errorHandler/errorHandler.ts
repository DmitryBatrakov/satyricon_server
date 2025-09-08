// import { NextFunction, Request, Response } from "express";
// import { HttpError } from "./HttpError.ts";

// export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
//     if (err instanceof HttpError) {
//         res.status(err.status).send(err.message);
//     } else {
//         console.error(err);
//         res.status(500).send("Unknown server error");
//     } 
// } 

import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

function hasStatus(e: unknown): e is { status: number; message?: string } {
  return typeof e === "object" && e !== null && typeof (e as any).status === "number";
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
    //   console.error("🔥 Unhandled error:", err);
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Validation failed",
      issues: err.issues.map(i => ({ path: i.path.join("."), message: i.message })),
    });
  }

  if (hasStatus(err)) {
    return res.status(err.status).json({ message: err.message ?? "Error" });
  }

  if (err instanceof Error) {
    return res.status(500).json({ message: err.message });
  }

  return res.status(500).json({ message: "Internal Server Error" });
}