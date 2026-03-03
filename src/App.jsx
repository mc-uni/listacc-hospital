import { Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";

import "react-toastify/dist/ReactToastify.css"
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Doctors from "./pages/Doctors";
import Appointment from "./pages/Appointment";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

import Dashboard from "./admin/pages/Dashboard";
import AdminLayout from "./admin/layout/AdminLayout"

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="doctors" element={<Doctors />} />
        <Route path="appointment" element={<Appointment />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />}/>
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="doctors" element={<Doctors />} />
      </Route>
    </Routes>
  );
}

export default App;