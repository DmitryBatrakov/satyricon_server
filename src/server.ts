import express from "express";
import { wineRouter } from "./routes/wineRouter.ts";
import { beerRouter } from "./routes/beerRouter.ts";
import { spiritsRouter } from "./routes/spiritsRouter.ts";
import { errorHandler } from "./errorHandler/errorHandler.ts";
import { nastoykiRouter } from "./routes/nastoykiRouter.ts";
import { coffeeRouter } from "./routes/coffeeRouter.ts";
import { teaRouter } from "./routes/teaRouter.ts";
import { lemonadeRouter } from "./routes/lemonadeRouter.ts";
import { freeAlcWineRouter } from "./routes/freeAlcWineRouter.ts";
import { freeAlcBeerRouter } from "./routes/freeAlcBeerRouter.ts";
import { HOST, DEFAULT_PORT, ALLOWED_ORIGINS } from "./config/serverConfig.ts";
import cors from "cors";
import { analyticsRouter } from "./routes/analysticsRouter.ts";

export const launchServer = () => {
    const app = express();
    // app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

    app.set("trust proxy", 1);

    const allowedOrigins = (
        process.env.ALLOWED_ORIGINS ?? "http://localhost:3000"
    )
        .split(",")
        .map((s) => s.trim());

    // app.use(
    //     cors({
    //         origin: allowedOrigins,
    //         methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    //         allowedHeaders: ["Content-Type", "Authorization"],
    //         maxAge: 86400,
    //     })
    // );

    const corsOptions: cors.CorsOptions = {
        origin: allowedOrigins,
        credentials: true, // <-- ВКЛЮЧИТЬ
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        maxAge: 86400,
    };

    app.use(cors(corsOptions));

    app.use(express.json());
    app.use("/api/analytics", analyticsRouter);

    app.get("/", (_req, res) => res.status(200).json({ ok: true }));
    app.get("/health", (_req, res) => res.status(200).send("ok"));

    app.use("/api/wines", wineRouter);

    app.use("/api/beers", beerRouter);

    app.use("/api/spirits", spiritsRouter);
    app.use("/api/nastoyki", nastoykiRouter);

    app.use("/api/coffee", coffeeRouter);
    app.use("/api/tea", teaRouter);
    app.use("/api/lemonade", lemonadeRouter);

    app.use("/api/free-alc-wine", freeAlcWineRouter);
    app.use("/api/free-alc-beer", freeAlcBeerRouter);

    app.use(errorHandler);

    const port = Number(process.env.PORT) || DEFAULT_PORT; // Railway подставит свой порт
    app.listen(port, HOST, () => {
        console.log(`Listening on http://${HOST}:${port}`); // логируем реальный порт
    });
};
