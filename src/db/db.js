import mongoose from "mongoose";

const dbConnection = async () => {
  try {
    const url = `${process.env.MONGODB_URL}/${process.env.DBNAME}`;
    await mongoose.connect(url);
  } catch (error) {
    console.log(`dbConnection connection failed ${error}`);
    process.exit(1);
  }
};

export default dbConnection;
