import mongoose from "mongoose";

const Schema = new mongoose.Schema({
    title:{
        type:String,
        required:true

        // required is that they have to put title 
    },
    description:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
     authorImg:{
        type:String,
        required:true
    },
    date:{
        type:String,
        default:Date.now()

        //date.now will give the time in real time
    },

}
)

// ye schema ban jayega everytime we reload 
// lekin her dafa baar baar new files na banyein isliye or lagaya
// k agar blog schema bana hua hai to na banayein
const BlogModel = mongoose.models.blog || mongoose.model('blog', Schema)

export default BlogModel;