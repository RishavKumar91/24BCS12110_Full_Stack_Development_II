import CourseList from "./CourseList";
function CourseCatalog({user}){
return(
<div>
    <h2>
        COURSE CATALOG
    </h2>
<CourseList user={user}/>
</div>
)
}
export default CourseCatalog;
