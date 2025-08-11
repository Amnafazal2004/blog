import { NextResponse } from "next/server"
import {writeFile} from 'fs/promises'
import BlogModel from "@/models/BlogModel";
import {ConnectDB} from "@/lib/config/db"
//agar default export hai to wo file/function {} k begair export hoga 

const fs = require('fs')

//ye dtabase se connection banayega 
const LoadDB = async () => {
    await ConnectDB();
}
LoadDB();

//ek get request se ap data send kerrahay ho takay screen per print ho
//get request ka fetch wahan banatay jahan ap ko database se utha ker print kerwana ho

//ek post request se ap data recieve kerraahy ho takay wo database main store hojaye phir kaheen ap print ker sako usse
//post request ka fetch jb banatay jb apko koi data database  k ander daal rahay ho




// a get request 
export async function GET(request) {
//this is used when we click on the one blog on  home page which will get a id in the url
//through that we will print the blog with that specific id 

    //This line gets the value of the id parameter from the request URL.
    // For example, if the request URL is:
    ///api/blogs?id=662f3826abfcabc123456789
    //then blogId will be:
    // "662f3826abfcabc123456789
    const blogId = request.nextUrl.searchParams.get("id");
    //Check if id was actually provided.If not, we don’t try to fetch from the database to avoid errors.
    if(blogId){
        //This uses Mongoose's findById() method to find a blog document in MongoDB with that exact _id.
        const blog = await BlogModel.findById(blogId);
        return NextResponse.json(blog);

    }
    else{

    //this is used when u want to print all documents like on the page of home 


           //all the data that is in the database, we will get it as a get request means
    //it will be printed on the screen
    // This uses Mongoose's .find({}) method.
    // The {} means "no filter" — so it returns all documents from the blogs collection.
    // The result is an array of blog objects.


    const blogs = await BlogModel.find({});
    return NextResponse.json({blogs})
    //idher {blogs} aesay isliye raka beacuse bloglist main jahan hum fetch kareyingy wahan humne ek object
    //k ander is array ko daalna hai 

    }
}

//creating api endpoint to delete the blog
export async function DELETE(request) {
    const id = await request.nextUrl.searchParams.get('id');
    const blog = await BlogModel.findById(id);
    //deleting the image from the puublic folder because when we add
    //the image it goes into the public folder
    fs.unlink(`./public${blog.image}`, ()=>{});
    //deleting all the data about the blog
    await BlogModel.findByIdAndDelete(id);
    return NextResponse.json({msg:"Blog Deleted"})

    
}


//ek post request jis k zariye saara data jo chahiye hoga wo ayega 
export async function POST(request){

    //jo bhi data ayega wo formdata k ander jayega 
    //Jo bhi file ya fields frontend se ayein gi, wo sab formData ke andar milengi.
    const formData = await request.formData();
    //us hi waqt ka time,data lanay k liye
    //Har image ka naam unique bananay k liye current waqt ka timestamp le liya.
    const timestamp = Date.now();


    //rmData me se image naam wali field nikali gayi hai — jo uploaded file hai.
    const image = formData.get('image');
    //le ko arrayBuffer me convert kiya gaya taake usay memory me binary format me process kar sakein.
    const imageByteData = await image.arrayBuffer();
    //Buffer Node.js ka object hai jo binary data ko handle karta hai. arrayBuffer ko ab Buffer me badal rahe hain.
    const buffer = Buffer.from(imageByteData);
    //Ek path banaya gaya jahan image save hogi public folder main. Naam me timestamp bhi add kiya gaya taake har image ka naam unique ho.
    const path = `./public/${timestamp}_${image.name}`;
    //image file ko server ke folder me likh diya gaya (save kar diya).
    await writeFile(path,buffer);
    //Image ka URL banaya gaya jo frontend ko bheja jaye ga.
    const imgUrl = `/${timestamp}_${image.name}`

//this is to separate all the things from formdata so we can put in database
    const blogData = {
        title:`${formData.get('title')}`,
        description:`${formData.get('description')}`,
        category:`${formData.get('category')}`,
        author:`${formData.get('author')}`,
        //image ka jo url alag kia tha pehlay is hi ko dtaabase main daal deingy
        image:`${imgUrl}`,
        authorImg:`${formData.get('authorImg')}`,   
    }

    //through this the data will be added into the database according to the schema created in blogmodel
    await BlogModel.create(blogData);
    console.log("Blog saved");

    return NextResponse.json({success:true,msg:"blog added"});


}