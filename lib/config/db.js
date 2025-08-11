import mongoose from "mongoose";

//ek database bananay k liye 
export const ConnectDB = async ()=>{
    await mongoose.connect('mongodb+srv://blog:bibibaboo@cluster0.0hwqwem.mongodb.net/blog')
    console.log("DB connected")
}









// //for local
// const ConnnectDB = async ()=>{
//     await mongoose.connect('mongodb://localhost:27017/blog')
//     console.log("DB connected")
// }
 