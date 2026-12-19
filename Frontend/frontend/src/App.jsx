import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import UserDashboard from "./Pages/UserDashboard";
import AddStudent from "./Pages/AddStudent";
import ViewStudent from "./Pages/ViewStudent";
import EditStudent from "./Pages/EditStudent";
import ForgotPassword from "./Pages/ForgotPassword";
import ResetPassword from "./Pages/ResetPassword";
import CareerAnalysis from "./Pages/Career-Analysis";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />}/>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
         <Route path="/user-dashboard" element={<UserDashboard/>}/>
        <Route path="/home" element={<Home />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/edit-student/:id" element={<EditStudent />} />
        <Route path="/student/:id" element={<ViewStudent />} />
        <Route path="/career-analysis" element={<CareerAnalysis/>}/>
        <Route path="/forgot-password" element={<ForgotPassword />} />
       <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
