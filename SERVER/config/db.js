import mongoose from "mongoose";

const connection = () => {
  mongoose.connect(process.env.MongodB_Url).then(() => {
    console.log("Database Connected SUCCESSFULLY !");
  });
};

export default connection
