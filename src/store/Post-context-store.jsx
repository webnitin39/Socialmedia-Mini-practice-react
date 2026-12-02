import React, { useContext, useReducer } from 'react'
import { createContext } from 'react'


const DefaultData = [
   { id: 1,
    para:"this is first para ",
    title:"pahla title "},

    { id: 2,
    para:"my constent love is priya ,i do something else for that",
    title:"constent love "}

]

const PostAction = (DefaultData ,addPost,dltPost)=>{

}

export const PostContext = createContext({
    PostData:"",
    addPost: () => { },
    dltPost: () => { }
})


const PostContextProvider = ({ children }) => {

    
const [PostData, dispatch] = useReducer( PostAction, DefaultData)

const addPost = ()=>{

};
const dltPost= ()=>{

};
    
    return (
        <PostContext.Provider value={{
            DefaultData,
            addPost,
            dltPost
        }}>

            {children}

        </PostContext.Provider>
    )
}

export default PostContextProvider