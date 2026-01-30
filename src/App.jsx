import { Routes, Route } from 'react-router-dom';
import Sidebar from './component/Sidebar/Sidebar';
import Home from './pages/Home/Home';
import './App.css';

function App() {
    return (
        <div className="app-container">
            <Sidebar />

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/home" element={<Home />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;