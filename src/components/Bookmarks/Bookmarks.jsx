 
import PropTypes from "prop-types";
import Bookmark from "../Bookmark/Bookmark";

const Bookmarks = ({boookmarks, redingTime}) => {
    return (
        <div className="md:w-1/3 text-center bg-slate-200 rounded-2xl m-10 ">
            <div>
                <h3 className="font-bold"> Reading Time :{redingTime}</h3>
            </div>
            <h2 className="font-bold text-2xl"> boookmarks:{boookmarks.length}</h2>

            {
                boookmarks.map((boookmark,idx) => <Bookmark key={idx} bookmark={boookmark}></Bookmark>)
            }
        </div>
    );
};
 Bookmarks.PropTypes ={
    boookmarks:PropTypes.array,
    redingTime:PropTypes.number
 }
 
export default Bookmarks;