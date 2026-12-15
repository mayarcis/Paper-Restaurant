import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import { Toaster } from "react-hot-toast";
import AdminDashboard from "./components/Admin/AdminDashboard";

function App() {
    return (
        <>
            <Toaster position="top-center"
             reverseOrder={false} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                {/* Admin Route*/}
                <Route path="/admin/dashboard" element={<AdminDashboard/>}/>
            </Routes>
        </>
    );
}

export default App;
