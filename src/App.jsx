

import './App.css'
import { Tooltip, Toast, Popover } from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import PostList from './components/PostList';

import PostContextProvider from './store/Post-context-store';

function App() {



  return (
    <PostContextProvider>
      <div className='app_container'>

        <Sidebar></Sidebar>

        <div className='content'>
          <Header></Header>


          <PostList></PostList>

          <Footer></Footer>
        </div>

      </div>
    </PostContextProvider>

  )
}

export default App
