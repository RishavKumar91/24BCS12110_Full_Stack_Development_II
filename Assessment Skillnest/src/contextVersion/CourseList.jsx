import { useContext } from "react";

import CourseContext from "../CourseContext";
import StudentProfile from "./StudentProfile";
function CourseList(){
    const { setEnrolledCount } = useContext(CourseContext);
    function enroll(){
    setEnrolledCount(previous => {
        if(previous < 3){
            return previous + 1;
        }
        return previous;
    });
}

    return(
        <div className="course-container">
            <h3>
                Courses
            </h3>
            <p>
                React Basics ₹999
            </p>

            <button onClick={enroll}>
                Enroll
            </button>

            <p>
                Node.js Essentials ₹1199
            </p>

            <button onClick={enroll}>
                Enroll
            </button>

            <p>
                UI/UX Design ₹799
            </p>

            <button onClick={enroll}>
                Enroll
            </button>
            <StudentProfile />
        </div>
    )
}
export default CourseList;
