import StudentProfile from "./StudentProfile";
function CourseList({user}){
return(
<div>
    <h3>
        Courses
    </h3>
    <p>
        React Basics ₹999
    </p>

    <p>
        Node.js Essentials ₹1199
    </p>

    <p>
        UI/UX Design ₹799
    </p>

    <StudentProfile user={user}/>
</div>
)
}
export default CourseList;
