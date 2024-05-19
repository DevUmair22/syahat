import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Signup from "../pages/signup.jsx";
import Login from "../pages/login.jsx";
import Dashboard from '../pages/Dashboard/dashboard.jsx'
import TourCreation from "../pages/tourCreation.jsx";
import Tours from "../pages/tours.jsx";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/sign-up" element={<Signup />} />
        <Route path="/login" element={<Login />} />
<Route path="/tour-creation"  element={<TourCreation/>}/>
         <Route path="/dashboard" element={<Dashboard />} />
         <Route path="/tours" element={<Tours />} />
      </Routes>
    </Router>
  );
}
export default AppRoutes;
