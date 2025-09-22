import PropTypes from 'prop-types';
import { FaBookmark } from "react-icons/fa";

const Blog = ({ blog, handlerAddToBookmark, handelMarkReadTime}) => {
  const { title, cover, reading_time, author, author_img, posted_date, hashtags } = blog;
  return (
    <div className='mb-10 space-y-4'>
      <img className='w-full rounded-xl' src={cover} alt="" />
      <div className='flex justify-between mb-4'>
        <div className='flex'>
          <img className='w-16' src={author_img} alt="" />
          <div className='ml-4 pt-2' >
            <h3>{author}</h3>
            <p>{posted_date}</p>
          </div>
        </div>
        <div className='pt-2'>
          <span className='pb-10' >{reading_time}min read </span>
          <button onClick={ () =>handlerAddToBookmark(blog)}
            className='text-red-600 mt-3'>
            <FaBookmark></FaBookmark>
          </button>

        </div>
      </div>
      <h2>{title}</h2>
      <p>
        {
          hashtags.map((hash, idx) => <span key={idx}> <a href=''>#{hash}</a></span>)
        }
      </p>
      <button className='text-purple-600 font-bold underline' onClick={() =>handelMarkReadTime(reading_time)}> mark As read</button>
    </div>
  );
};
Blog.propTypes = {
  blog: PropTypes.object.isRequired,
  handlerAddToBookmark: PropTypes.func
};
export default Blog;