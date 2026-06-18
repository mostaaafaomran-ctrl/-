import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Roadmap from './pages/Roadmap';
import Workflows from './pages/Workflows';
import Challenges from './pages/Challenges';
import Freelance from './pages/Freelance';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-900 text-white" dir="rtl">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/workflows" element={<Workflows />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/freelance" element={<Freelance />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
