import React, { useContext } from 'react'
import { PostContext } from '../store/Post-context-store'


const Post = ({data}) => {
  
  

  return (
    <section className="card" >
  <img src="..." className="card-img-top" alt="..."/>
  <div className="card-body">
    <h4 className="card-title">{data.title}</h4>
    <p className="card-text"> {data.para}</p>
    <a href="#" className="btn-solid theme-primary">Go somewhere</a>
  </div>
</section>



  )
}

export default Post