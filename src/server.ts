import dotenv from "dotenv";
dotenv.config();

import app from './app';
import {connectDb} from './config/dbConfig';


const PORT = process.env.PORT || 5000

const startServer = async () =>{
  try{
    await connectDb();
    app.listen(PORT, () =>{
      console.log("SERVER STARTED SUCCESSFULLY");
    })
  }

  catch(error)
  {
    console.log("Server not started due to DB Connection Failed");
  }
}


startServer();