const MONGO_URL: string | any = process.env.MONGO_URL;
import mongoose from "mongoose";

export const connect = async ():Promise<void> => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connect susccess");
  } catch (error) {
    console.log("Connect failed");
  }
}


