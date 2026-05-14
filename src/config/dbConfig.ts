import mongoose from 'mongoose';

export const connectDb = async () =>{

  try{
    await mongoose.connect(process.env.MongoDb_URL as string);
    console.log("Mongodb Connected");
  }
  catch(error)
  {
    console.log("Mongodb Connection Failed : " , error);
    throw error;
  }

}