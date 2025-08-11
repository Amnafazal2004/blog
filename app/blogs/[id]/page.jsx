"use client"
import { assets, blog_data } from '@/Assets/assets';
import React, { useEffect, useState } from 'react'
import Image from 'next/image';
import Footer from '@/components/Footer';
import Link from 'next/link';
import axios from 'axios'

const page =  ({params}) => {

    const [data,setData] = useState(null);


    //idher id as parameter isliye nhi dala bcz id fetchblogs se khud hi atti hai
    const fetchBlogData = async ()=>{
        const response = await axios.get('/api/blogs', {
            //The params object sends query parameters like this: /api/blog?id=123456
            params:{
            //so basically there is a file named as blogs/[id] which lets u open the page according to the id
            //and the params.id basically gets the id from that url
            //Yeh line server ko request bhejti hai /api/blog?id=... jahan id tumhare page ke URL se aayi hoti hai.
                id:params.id 
            }
        })
        setData(response.data);

        }

        ///blogs/[id] then params.id contains the blog ID from the URL.
        // like: URL: /blogs/662f38abcd123456789abcde
        // params.id = "662f38abcd123456789abcde"
        // axios.get('/api/blog', {
        // params: { id: params.id }
        //  })
        // Automatically creates a request like: GET /api/blog?id=662f38abcd123456789abcde
        //Server receives id from query string
        // uses Mongoose.findById() to search MongoDB
        // Returns the blog document as JSON and saves it in setData(respone.data);


    // jb bhi page reload ho to ye saara data anna chahiye isliye useeffect lgaya
    useEffect(()=>{
        fetchBlogData();
    },[])

//if the data is not empty then print all of these  else just print empty fragmnet
  return (data?<>
    <div className='bg-gray-200 py-5 px-5 md:px-12 lg:px-28'>
        <div className='flex justify-between items-center'>
            <Link href='/'>
            <Image src={assets.logo} width={180} alt='' className='w-[130px] sm:w-auto'></Image>
            </Link>
            <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0px_black]'>Get started <Image src={assets.arrow} alt=''></Image></button>
        </div>
        <div className='text-center my-24'>
            <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto'>{data.title}</h1>
            <Image src={data.authorImg} width={60} height={60} alt='' className='mx-auto mt-6 border border-white rounded-full '></Image>
            <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>{data.author}</p>
        </div>    
    </div>
    <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10'>
        <Image className='border-4' src={data.image} width={1280} height={720} alt=''></Image>
        <h1 className='my-8 text-[26px] font-semibold'>Introduction:</h1>
        
        {/* through this while adding the description u can write it with html */}
        {/* but in thsi the tailwind css doesnt work so u need to define a class name like here
        blog-content then go to global.css and write the css there
     */}
        <div className='blog-content' dangerouslySetInnerHTML={{__html:data.description}} ></div>
      
        <div className='my-24'>
            <p className='text-black font font-semibold my-4 '>Share this article on Social Media</p>
            <div className='flex'>
                <Image src={assets.facebook_icon} width={50} alt=''></Image>
                 <Image src={assets.twitter_icon} width={50} alt=''></Image>
                  <Image src={assets.googleplus_icon} width={50} alt=''></Image>
            </div>
        </div>

    </div>
    <Footer></Footer>
    </>:<></>

  )

}
export default page
