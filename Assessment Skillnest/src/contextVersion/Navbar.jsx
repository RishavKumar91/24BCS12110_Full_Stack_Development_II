import { useContext, useEffect } from "react";

import useUser from "../useUser";
import CourseContext from "../CourseContext";
function Navbar(){
    const user = useUser();
    const {
        enrolledCount
    } = useContext(CourseContext);
    useEffect(()=>{
        console.log(
            `Enrollment updated. Total courses: ${enrolledCount}`
        );
    },[enrolledCount]);

    return(
        <div className="navbar">
            <h2>
                Welcome, {user.name}
            </h2>

            <p>
                Program: {user.program}
            </p>

            <p>
                Enrolled: {enrolledCount} courses
            </p>
        </div>
    )
}
export default Navbar;
