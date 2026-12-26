import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import { Toaster } from "react-hot-toast";
import AdminDashboard from "./components/Admin/AdminDashboard";
import Contact from "./Pages/contact";
import AdminLayout from "./components/Admin/AdminLayout";
import MenageUser from "./components/Admin/Mange/User/MenageUser";
import ManageProdact from "./components/Admin/Mange/Prodacts/ManageProdact";

function App() {
    return (
        <>
            <Toaster position="top-center" reverseOrder={false} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/Contact" element={<Contact />} />

                {/*Admin Route*/}
                <Route path="/admin" element={<AdminLayout />}>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="manage/user" element={<MenageUser/>} />
                    <Route path="manage/prodact" element={<ManageProdact/>} />
                </Route>
            </Routes>
        </>
    );
}

export default App;
