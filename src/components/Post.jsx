
import { useContext } from "react";
import { RiDeleteBack2Fill } from "react-icons/ri";
import { PostContext } from "../store/Post-context-store";


const Post = ({ data }) => {
const {dltPost}= useContext(PostContext)



  return (
    <section className="card post-card" >
      <img src="..." className="card-img-top" alt="..." />
      <div className="card-body">
        <h4 className="card-title">{data.Title}</h4>
        <p className="card-text"> {data.Description}</p>
        <p className="card-text"> {data.Goal}</p>
        <a href="#" className="btn-solid theme-primary">Go somewhere</a>
         <span onClick={()=>dltPost(data.postId)} className="position-absolute top-0 start-100 translate-middle p-2  border border-light delete-icon ">
  <RiDeleteBack2Fill />
    </span>
    <div className="alert alert-primary" role="alert">
    post are reacted by {data.userId} people 
    {/* {data.like} */}
</div>
      </div>

    </section>



  )
}

export default Post