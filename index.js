import app from "./app.js";
import dotenv from "dotenv";
import dbConnection from "./src/db/db.js";

dotenv.config({
  path: "./.env",
});

dbConnection()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`server is running in port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log(` server running is failed ${error}`);
  });
