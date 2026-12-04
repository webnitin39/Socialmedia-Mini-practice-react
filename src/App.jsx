

import './App.css'
import { Tooltip, Toast, Popover } from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
// import PostList from './components/PostList';

import PostContextProvider from './store/Post-context-store';
import CreatePost from './components/CreatePost';
import { useState } from 'react';
// import PostList from './components/postList'; 
import PostList from './components/PostList';

// in dino file ko import karne per kaam ho raha hai jabki file ek hai mere paas 
// // import PostList from './components/postList'; 
// import PostList from './components/PostList';
// iska samajh hi nahi aaya kuchh



function App() {

  const [selective, setSelective] = useState("Home")

  return (
    <PostContextProvider>
      <div className='app_container'>

        <Sidebar setSelective={setSelective} selective={selective} />

        <div className='content'>
          <Header></Header>
          {
            selective === "Home" ? <PostList></PostList> : <CreatePost></CreatePost>
          }



          <Footer></Footer>
        </div>

      </div>
    </PostContextProvider>

  )
}

export default App
