"use client"
import { blog_data } from '@/Assets/assets'
import React, {useEffect, useState} from 'react'
import Blogitem from './Blogitem'
import axios from 'axios'

const Bloglist = () => {
    
const [menu,setMenu] = useState("All");
const [blogs,setBlogs] = useState([]);

//jo bhi saarey blogs database main hain un ko fetch kerk laganay k liye ye kia
const fetchBlogs = async() => {
  const response = await axios.get('/api/blogs');
  //ye ek get request getvh kerrahay jis ka nextresponse main blogs atta so
  //here response.data.blogs
  setBlogs(response.data.blogs);
  console.log(response.data.blogs);
}


//so fetchblogs will load whenever page is refreshed
//u need to  use fetchblogs when u write a function here or when u want 
//it to show eeverytime 
useEffect(()=>{
fetchBlogs();
},[])

  return (
    <div>
    <div className='flex justify-center gap-6 my-10'>
        <button onClick={()=>setMenu('All')} className={menu==="All"?'bg-black text-white py-1 px-4 rounded-sm': ""}>All</button>
        <button onClick={()=>setMenu('Technology')} className={menu==="Technology"?'bg-black text-white py-1 px-4 rounded-sm': ""}>Technology</button>
        <button onClick={()=>setMenu('Startup')} className={menu==="Startup"?'bg-black text-white py-1 px-4 rounded-sm': ""}>Startup</button>
         <button onClick={()=>setMenu('Lifestyle')} className={menu==="Lifestyle"?'bg-black text-white py-1 px-4 rounded-sm': ""}>Lifestyle</button>

      
    </div>
    <div className='flex flex-wrap justify-around gap-1 gap-y-10  mb-16 xl:mx-24  '>
      {/* everything that is being displayed is from database */}
         {blogs.filter((item)=>menu==="All"?true:item.category===menu).map((item,index)=>{
          //jo fields database k ander se jis naam se arraheen wo hi likhaingy yahan
            return <Blogitem key={index} id={item._id} image={item.image} title={item.title} description={item.description} category={item.category}  />
         })}
    </div>

    </div>
  )
}

export default Bloglist
