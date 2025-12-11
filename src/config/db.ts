import mongoose from 'mongoose'

export const connectDB = async() => {
  try {
    const connecting = await mongoose.connect(process.env.MONGODB_URL!)
    console.log(`MongoDB Connected: ${connecting.connection.host}`)
  }catch(err){
    console.log(err)
  }
}