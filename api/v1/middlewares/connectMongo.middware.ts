import * as database from "../../../config/database";
import { Request, Response } from "express";

export const connectMongo = async (req: Request, res: Response, next: any) => {
  await database.connect();
  next();
};