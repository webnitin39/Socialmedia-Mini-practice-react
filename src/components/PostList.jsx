import React, { useContext } from 'react'
import { PostContext } from '../store/Post-context-store'
import Post from './Post'

const PostList = () => {
  const { PostData } = useContext(PostContext)

  return (
    <div className='post-list-container'>
      {PostData.map(data => <Post key={data.postId} data={data} />)}




    </div>


  )
}

export default PostList