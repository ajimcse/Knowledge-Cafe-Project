  import { useState } from 'react'
import './App.css'
import Blog from './components/Blog/Blog'
import Blogs from './components/Blogs/Blogs'
import Bookmarks from './components/Bookmarks/Bookmarks'
import Header from './components/Header/Header'
 
function App() {
   
  const [boookmarks, setBookmarks] =useState([]);
  const [redingTime, SetReadingTime] =useState(0)
   
  const handlerAddToBookmark= blog =>{
      const newBoolmsrks= [...boookmarks, blog];
      setBookmarks(newBoolmsrks)
  }
   const handelMarkReadTime = time =>{
   const newReadTime = redingTime + time;
   SetReadingTime(newReadTime)
   }
  

  return (
    <>
       
      <Header></Header>
     <div className='md:flex  w-11/12 mx-auto'>
          <Blogs handlerAddToBookmark={handlerAddToBookmark} handelMarkReadTime={handelMarkReadTime}></Blogs>
          <Bookmarks boookmarks={boookmarks} redingTime={redingTime} ></Bookmarks>
        
     </div>
      
       
    </> 
  )
}

export default App
