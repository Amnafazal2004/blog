import { assets } from '@/Assets/assets'
import React from 'react'
import Image from 'next/image'

const BlogTableItem = ({authorImg,title,author,date,deleteblog, mongoId}) => {

  //the date comes through the timestamp 
  //but it comes in this form "172338494949" which is a string
  //so we need to change it in a number and then 
  //to get it in the proper form we need to use toDateString
  //but it works only with objects so we made the date an object and then used it
  const BlogDate = new Date(Number(date)); 

  return (
    <tr className='bg-white border-b'>
        <th scope='row' className='items-center gap-3 hidden sm:flex px-6 py-4 font-medium text-gray-900 whitespace-nowrap'>
            <Image alt='' width={40} height={40} src={authorImg?authorImg:assets.profile_icon} />
            <p>{author?author:"No author"}</p>

        </th>
        <td className='px-6 py-4'>
            {title?title:"no title"}
        </td>
        <td className='px-6 py-4'>
          {BlogDate.toDateString()}
        
        </td>
        <td  onClick={()=>deleteblog(mongoId)} className='px-6 py-4 cursor-pointer'>
           x
        </td>
        
         
    </tr>
  )
}

export default BlogTableItem
