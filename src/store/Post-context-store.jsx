import React, { useContext, useReducer } from 'react'
import { createContext } from 'react'


const DefaultData = [
    {
        postId: 1,
        Title: "this is first para ",
        Description: "first title ",
        userId: 21
    },

    {
       postId: 2,
        Title: "my constent love is priya ,i do something else for that",
        Description: "constent love ",
         userId: 22
    },
     {
        postId: 3,
        Title: "this is first para ",
         Description: "pahla title ",
         userId: 23
    },

    {
        postId: 4,
        Title: "my constent love is priya ,i do something else for that",
        Description: "constent love ",
          userId: 24
    }

]
export const PostContext = createContext({
    PostData: "",
    addPost: () => { },
    dltPost: () => { }
})

const PostdataReducer = (crrPostList, action) => {
    let newPostList = crrPostList
    if (action.type === "DLT_POST") {
        newPostList = crrPostList.filter(data => data.postId !== action.payload.postId)
    } else if (action.type === "ADD_POST") {
    newPostList = [action.payload,...newPostList]
    // console.log(action.payload)
        
    }
    return newPostList;
};



const PostContextProvider = ({ children }) => {
    const [PostData, dispatchPostData] = useReducer(PostdataReducer, DefaultData)

    const addPost = (Title, Description, Goal, userId, select,postId) => {
        dispatchPostData({
            type: "ADD_POST",
            payload: {
                postId,
                Title,
                Description,
                Goal,
                userId,
                select
            }
        })



    };
    const dltPost = (postId) => {
        dispatchPostData({
            type: "DLT_POST",
            payload: {
                postId,
            },
        })
    };

    return (
        <PostContext.Provider value={{
            PostData,
            addPost,
            dltPost
        }}>

            {children}

        </PostContext.Provider>
    )
}

export default PostContextProvider