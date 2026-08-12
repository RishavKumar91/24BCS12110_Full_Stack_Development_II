import CourseCatalog from "./CourseCatalog";
function Dashboard({user}){
return(
<div>
    <h2>
        Dashboard
    </h2>
<CourseCatalog user={user}/>
</div>
)
}
export default Dashboard;
