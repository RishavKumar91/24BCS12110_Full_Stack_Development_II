import { useState } from "react";

import UserContext from "./UserContext";
import CourseContext from "./CourseContext";

import Dashboard from "./contextVersion/Dashboard";
import Navbar from "./contextVersion/Navbar";
function App(){
    const user = {
        name:"Karan Mehta",
        email:"karan@gmail.com",
        program:"Web Development"
    };
    const [enrolledCount, setEnrolledCount] = useState(0);
    return(
        <UserContext.Provider value={user}>
            <CourseContext.Provider 
                value={{
                    enrolledCount,
                    setEnrolledCount
                }}
            >
                <h1>
                    SKILLNEST - ONLINE LEARNING PLATFORM
                </h1>
                <Navbar />
                <Dashboard />
            </CourseContext.Provider>
        </UserContext.Provider>
    )
}
export default App;
