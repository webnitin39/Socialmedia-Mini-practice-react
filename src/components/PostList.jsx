import React, { useContext } from 'react'
import { PostContext } from '../store/Post-context-store'
import Post from './Post'

const PostList = () => {
    const {DefaultData} = useContext(PostContext)
    console.log(DefaultData)
  return (
   <>
   {DefaultData.map(data =><Post key={data.id} data={data}/> )}


  

  </>


  )
}

export default PostList