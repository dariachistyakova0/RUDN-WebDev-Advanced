import express from "express";
import type { Request, Response, NextFunction } from "express";
import { cardsRouter } from "./routes/cards.router.ts";

const app = express();

app.use(express.json());
app.use(cardsRouter);

app.use((req: Request, res: Response) => {
    res.status(404).json({ error: "Not found" });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
});

app.listen(3001);