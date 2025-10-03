import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config()

const DEFAULT_LOCAL_URI = 'mongodb://127.0.0.1:27017/blinkeyit'

async function connectDB(){
  try {
    const uri = process.env.MONGODB_URI || DEFAULT_LOCAL_URI
    if(!process.env.MONGODB_URI){
      console.log("MONGODB_URI not set. Falling back to local MongoDB:", DEFAULT_LOCAL_URI)
    }
    await mongoose.connect(uri)
    console.log("connect DB")
    
  } catch (error) {
    console.log("Mongodb connect error",error)
    process.exit(1)
  }

}

export default connectDB