import React, { useContext, useReducer } from 'react'
import { createContext } from 'react'


const DefaultData = [
    {
        postId: 1,
        TitleElement: "this is first para ",
        DescriptionElement: "first title ",
        userIdElement: 23
    },

    {
        id: 2,
        para: "my constent love is priya ,i do something else for that",
        title: "constent love ",
        like: 23
    }, {
        id: 3,
        para: "this is first para ",
        title: "pahla title ",
        like: 23
    },

    {
        id: 4,
        para: "my constent love is priya ,i do something else for that",
        title: "constent love ",
        like: 23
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
    console.log(action.payload)
        
    }
    return newPostList;
};



const PostContextProvider = ({ children }) => {
    const [PostData, dispatchPostData] = useReducer(PostdataReducer, DefaultData)

    const addPost = (TitleElement, DescriptionElement, GoalElement, userIdElement, selectElement,postId) => {
        dispatchPostData({
            type: "ADD_POST",
            payload: {
                postId,
                TitleElement,
                DescriptionElement,
                GoalElement,
                userIdElement,
                selectElement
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