import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Leaderboard from './pages/Leaderboard';
import Learn from './pages/Learn';
import AiCoach from './pages/AiCoach';
import Admin from './pages/Admin';
import Rewards from './pages/Rewards';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />
        <main className="main">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard"   element={<Dashboard />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/learn"       element={<Learn />} />
            <Route path="/ai"          element={<AiCoach />} />
            <Route path="/rewards"     element={<Rewards />} />
            <Route path="/admin"       element={<Admin />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
