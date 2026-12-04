import { setServers } from "node:dns";

setServers(["1.1.1.1", "1.0.0.1"]);
import mongoose from "mongoose"

export const connectDB = async () => {
  await mongoose.connect('mongodb+srv://talhahabib842653_db_user:842653574159@cluster0.btizmj9.mongodb.net/Food_del').then(() => {
    console.log("DB Connected");
  })
}