
import Contact from "./components/Contact/Contact";
import {Routes, Route} from "react-router-dom";
import Papers from "./components/Mui-ux/Papers"
function App() {
    return (
        <>
            
            <Routes>
                <Route path="/" element={<Papers />} />
                <Route path="/contact" element={<Contact />} />
               
            </Routes>

        </>
    );
}

export default App;
