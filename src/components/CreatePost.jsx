import React, { useContext, useRef } from 'react'
import { PostContext } from '../store/Post-context-store'

const CreatePost = () => {

    const { addPost } = useContext(PostContext)

    const TitleElement = useRef()
    const DescriptionElement = useRef()
    const GoalElement = useRef()
    const userIdElement = useRef()
    const selectElement = useRef()



    const handleSubmit = (event) => {
        event.preventDefault()

        const Title = TitleElement.current.value
        const Description = DescriptionElement.current.value
        const Goal = GoalElement.current.value
        const UserId = userIdElement.current.value
        const Select = selectElement.current.value
        const postId = new Date().toLocaleString()


         TitleElement.current.value=""
         DescriptionElement.current.value=""
         GoalElement.current.value=""
         userIdElement.current.value=""
         selectElement.current.value=""



        addPost(
            Title,
            Description,
            Goal,
            UserId,
            Select,
            postId
        )
    }

    return (
        <div className='create-post-form'>
            <form onSubmit={(event) => handleSubmit(event)} >

                <div className="form-floating mb-3">
                    <input type="text" ref={TitleElement} className="form-control" id="floatingInputDisabled" placeholder="type here..." />
                    <label htmlFor="floatingInputDisabled">Title</label>
                </div>
                <div className="form-floating mb-3">
                    <input type="number" ref={userIdElement} className="form-control" id="floatingInputDisabled" placeholder="type here..." />
                    <label htmlFor="floatingInputDisabled">user-id</label>
                </div>
                <div className="form-floating mb-3 ">
                    <textarea ref={DescriptionElement} className="form-control" placeholder="Description" id="floatingTextareaDisabled" ></textarea>
                    <label htmlFor="floatingTextareaDisabled">Description</label>
                </div>
                <div className="form-floating mb-3 ">
                    <textarea ref={GoalElement} className="form-control" placeholder="Leave a comment here" id="floatingTextareaDisabled" ></textarea>
                    <label htmlFor="floatingTextareaDisabled">goal</label>
                </div>
                <div className="form-floating">
                    <select className="form-select" defaultValue="Story" ref={selectElement} id="floatingSelectDisabled" aria-label="Floating label disabled select example" >


                        <option value="Reel">Reel</option>
                        <option value="Post">Post</option>
                        <option value="Story">Story</option>
                    </select>
                    <label htmlFor="floatingSelectDisabled">Works with selects</label>
                </div>
                <button type='submit' className='button'> submit</button>
            </form>
        </div>
    )
}

export default CreatePost