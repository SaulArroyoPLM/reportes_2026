import { Routes, Route } from 'react-router-dom';
import Sidebar from './component/Sidebar/Sidebar';
import Home from './pages/Home/Home';
import FormatoBanner from './pages/Formato_banner/fomato_banner';
import './App.css';

function App() {
    return (
        <div className="app-container">
            <Sidebar />

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/pages/formato_banner" element={<FormatoBanner />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;