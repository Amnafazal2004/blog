'use client'
import { assets } from '@/Assets/assets'
import React, { useState } from 'react'
import Image from 'next/image'
import axios from 'axios'
import { toast } from 'react-toastify'

const page = () => {
  const [image,setImage] = useState(false);
  const [data,setData] = useState({
    title:"",
    description:"",
    category: "Startup",
    author:"Alex Bennett",
    authorImg:"/author_img.png",
  })

  const onChangeHandler = (event) =>{
    //Yeh line input field ka name attribute le rahi hai. 
    //Jaise agar <input name="email" /> hai, toh name = "email" ban jayega.
    const name = event.target.name;
    //Yeh line input field ke andar user ne jo likha hai, uss value ko le rahi hai.
    const value = event.target.value;
    //basically jo input leta jayega pooray form main wo attach kerta jayega saath
    //jesay agar title ka input lia to title=hello ker k baqi default values rakh layga
    //agar auhtor wagera sab update kerlia to saari updated values likh ker saari cgeezain setdata main daal dega
    setData(data=>({...data,[name]:value}));
    console.log(data);

  }

  const onSubmitHandler = async (e)=>{
    //on submitting the form it will not reload the page
    e.preventDefault();

    //puuting the data that is submitted from the form into formdata 
    //so it can be put into database 
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('category', data.category);
    formData.append('author', data.author);
    formData.append('authorImg', data.authorImg);
    formData.append('image', image);
    //basically data fetch kerraha api se 
    //api/blogs main jayega wahan formdata k ander saara data request kerrahay to 
    const response = await axios.post('/api/blogs', formData);
    if(response.data.success){
      //toastify used so if respone is success then it will give a notification of success
       toast.success(response.data.msg);
       //form submit honay k baad sab hat jaye,refresh hojaye
       setImage(false);
       setData({
    title:"",
    description:"",
    category: "Startup",
    author:"Alex Bennett",
    authorImg:"/author_img.png",
  });
    
    }
    else{
      toast.error("Error");
    }


  }



  return (
 <>
  <form onSubmit={onSubmitHandler} className='pt-5 px-5 sm:pt-12 sm:pl-16'>
    <p className='text-xl'>Upload Thumbnail</p>
     <label htmlFor="image"> {/*label click karne se file input open hota hai — kyun ke iska htmlFor="image" match karta hai input ke id="image" se. */}
      {/* Agar koi image select nahi hui to upload icon dikhayega (placeholder), warna user ki selected image ka preview. */}
      <Image src={!image?assets.upload_area:URL.createObjectURL(image)} width={140} height={70} alt=''></Image>
    </label>
    {/* Ye woh input hai jisme image upload hoti hai — magar ye chhupa hua hai. Label pe click karne se yeh file picker khulta hai. File select hone par setImage() function ke zariye file state me store hoti hai. */}
    <input onChange={(e)=>setImage(e.target.files[0])} // only the first selected file (e.target.files se saari selected files ki list atti hai to us main se hamain sirf first selected chahiye )
    type="file" id='image' hidden required />

    
    <p className='text-xl mt-4'>Blog title</p>
    <input  name='title' onChange={onChangeHandler} value={data.title}  className='w-full sm:w-[500px] mt-4 px-4 py-3 border' type="text" placeholder='Type here' required />

        <p className='text-xl mt-4'>Blog Description</p>
    <textarea name='description' onChange={onChangeHandler} value={data.description} className='w-full sm:w-[500px] mt-4 px-4 py-3 border' type="text" placeholder='write content here' required />
    <p  className='text-xl mt-4'>Blog category</p>
    <select name='category' onChange={onChangeHandler} value={data.category}  className='w-40 mt-4 px-4 py-3 border text-gray-500' id="">
      <option value="Startup">Startup</option>
      <option value="Technology">Technology</option>
      <option value="lifestyle">Lifestyle</option>
    </select>
    <br />
    <button type='submit' className='mt-8 w-40 h-12 bg-black text-white'>ADD</button>
  </form>
 </>
  )
} 

export default page
