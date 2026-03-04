
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Schemes from './pages/Schemes';
import SchemeDetails from './pages/SchemeDetails';
import Chatbot from './pages/Chatbot';
import Eligibility from './pages/Eligibility';
import Documents from './pages/Documents';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/schemes" element={<Schemes />} />
                        <Route path="/schemes/:id" element={<SchemeDetails />} />
                        <Route path="/chat" element={<Chatbot />} />
                        <Route path="/eligibility" element={<Eligibility />} />
                        <Route path="/documents" element={<Documents />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
