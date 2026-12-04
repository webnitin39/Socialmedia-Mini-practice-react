import React, { useContext, useEffect, useState } from 'react'
import { PostContext } from '../store/Post-context-store'
import EmptyPostList from './EmptyPostList'
import Loading from './Loading'
import Post from './Post'

const PostList = () => {
  const { PostData, addInitialPost } = useContext(PostContext)
  const [fetched, setfetched] = useState(true)


  useEffect(() => {
  try {
    
    fetch('https://dummyjson.com/posts')
      .then(res => res.json())
      .then(data => {
        addInitialPost(data.posts)
        setfetched(false)
      });
  } catch (error) {
    console.log(error)
    setfetched(false)
  }

  }, [])


  return (
    <div className='post-list-container'>
     
      {fetched && <Loading />}
      {!fetched && PostData.length === 0 && <EmptyPostList />}
      {!fetched && PostData.map(data => <Post key={data.id} data={data} />) } 






    </div>


  )
}

export default PostList