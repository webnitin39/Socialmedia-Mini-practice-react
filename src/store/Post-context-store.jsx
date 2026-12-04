import React, { useReducer } from 'react'
import { createContext } from 'react'


const DefaultData = [
    {
        id: 1,
        title: "this is first para ",
        body: "first title ",
        userId: 21
    },

    {
       id: 2,
        title: "my constent love is priya ,i do something else for that",
        body: "constent love ",
         userId: 22
    },
     {
        id: 3,
        title: "this is first para ",
         body: "pahla title ",
         userId: 23
    },

    {
        id: 4,
        title: "my constent love is priya ,i do something else for that",
        body: "constent love ",
          userId: 24
    }

]

export const PostContext = createContext({
    PostData: "",
    addPost: () => { },
    dltPost: () => { },
    addInitialPost:() =>{}
})

const PostdataReducer = (crrPostList, action) => {
    let newPostList = crrPostList
    if (action.type === "DLT_POST") {
        newPostList = crrPostList.filter(data => data.id !== action.payload.id)
    } else if (action.type === "ADD_POST") {
    newPostList = [action.payload,...newPostList]
    // console.log(action.payload)
        
    } else if (action.type === "ADD_Initial_POST") {
    newPostList = action.payload.posts
    // console.log(action.payload)
        
    }
    return newPostList;
};



const PostContextProvider = ({ children }) => {
    const [PostData, dispatchPostData] = useReducer(PostdataReducer, [])
    const addPost = (title, body, Goal, userId, tags,id) => {
        dispatchPostData({
            type: "ADD_POST",
            payload: {
                id,
                title,
                body,
                Goal,
                userId,
                tags
            }
        })



    };

    const addInitialPost = (posts) => {
        dispatchPostData({
            type: "ADD_Initial_POST",
            payload: {
               posts
            }
        })
    };


    const dltPost = (id) => {
        dispatchPostData({
            type: "DLT_POST",
            payload: {
                id,
            },
        })
    };

    return (
        <PostContext.Provider value={{
            PostData,
            addPost,
            dltPost,
            addInitialPost
        }}>

            {children}

        </PostContext.Provider>
    )
}

export default PostContextProvider