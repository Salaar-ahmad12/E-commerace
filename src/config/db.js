import mongoose from "mongoose";

export const ConnectToDB = async () => {
  try {
    mongoose.connect(process.env.MONGODB_URI);
  } catch (r) {
    console.log(r);
  } finally {
    console.log("DB is connected Successfully");
  }
};
