import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import NavBar from './components/comman/Navbar';
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Singup from "./pages/Auth/Singup";
import Login from "./pages/Auth/Login";
import PrivateRoute from "./pages/Auth/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import { useSelector } from "react-redux";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import TeacherDashboard from "./pages/Teacher/TeacherDashboard";
import StudentDashboard from "./pages/Student/StudentDashboard";
import Building from "./pages/Admin/BuildingPage";
import Classroom from "./pages/Admin/ClassroomPage";
import Lab from "./pages/Admin/LabPage";
import Settings from "./pages/Settings";
import Courses from "./pages/Teacher/courses";
import Classes from "./pages/Teacher/classes";
import Timetables from "./pages/Teacher/timetables";
import MyLabs from "./pages/Teacher/my-labs";
import AssignRoom from"./pages/Teacher/assign-room";


function App() {
  const { user } = useSelector((state) => state.profile);
  const [count, setCount] = useState(0);

  return (
    <div className="w-screen min-h-screen bg-gradient-to-br from-gray-700 to-gray-800 flex flex-col font-poppins ">
      <NavBar />
      <div className="flex-1 flex justify-center items-start p-4">
        <div className="w-full h-full mx-auto">
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/signup" element={<Singup />}/>
            <Route path="/login" element={<Login />}/>

            <Route
        element={<PrivateRoute> <Dashboard /> </PrivateRoute>} >
          <Route path="/settings" element={<Settings />} />
          {
            user && user.role === 'admin' && (<>
              <Route path="/dashboard" element={<AdminDashboard />} />
              {/*  add more admin routes here */}
              <Route path="/building" element={<Building />} />
              <Route path="/classroom" element={<Classroom />} />
              <Route path="/lab" element={<Lab />} />

              </> )
          }
          {
            user && user.role === 'teacher' && (<>
              <Route path="/dashboard" element={<TeacherDashboard />} />
              {/*  add more teacher routes here */}
               <Route path="/courses" element={<Courses />} />
               <Route path="/classes" element={<Classes />} />
               <Route path="/my-timetables" element={<Timetables />} />
                <Route path="/assign-room" element={<AssignRoom />} />
                <Route path="/my-labs" element={<MyLabs />} />
                {/* <Route path="/settings" element={<settings />} /> */}

              </> )
          }
          {
            user && user.role === 'student' && (<>
              <Route path="/dashboard" element={<StudentDashboard />} />
              {/*  add more student routes here */}
              </> )
          }

        </Route>
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
