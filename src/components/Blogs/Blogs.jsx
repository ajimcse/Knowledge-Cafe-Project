import { useEffect, useState } from "react";
import Blog from "../Blog/Blog";
import PropTypes from 'prop-types';

const Blogs = ({handlerAddToBookmark, handelMarkReadTime }) => {
    const [blogs, setBlogs] = useState([])

    useEffect(() => {
        fetch('Blogs.json')
            .then(res => res.json())
            .then(data => setBlogs(data))
    }, [])
    return (
        <div className="md:w-2/3">
             
            <h1 className="text-4xl font-bold"> Blogs:{blogs.length}</h1> 
            {
                blogs.map(blog => <Blog
                    key={blog.id} 
                    blog={blog}
                    handlerAddToBookmark={handlerAddToBookmark}
                    handelMarkReadTime={handelMarkReadTime}
                ></Blog>)
            }
        </div>
    );
};

 Blogs.PropTypes = {
  handlerAddToBookmark: PropTypes.func,
  
};

export default Blogs;