import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatbotWidget from './components/ChatbotWidget';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CitizenDashboard from './pages/CitizenDashboard';
import RecommendationEngine from './pages/RecommendationEngine';
import SchemesExplorer from './pages/SchemesExplorer';
import GrievancePortal from './pages/GrievancePortal';
import OfficerDashboard from './pages/OfficerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import JanAadhaarEligibility from './pages/JanAadhaarEligibility';

function App() {
  const [language, setLanguage] = useState('en');

  return (
    <AuthProvider>
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar language={language} setLanguage={setLanguage} />
          
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<CitizenDashboard />} />
              <Route path="/recommend" element={<RecommendationEngine />} />
              <Route path="/janaadhaar" element={<JanAadhaarEligibility />} />
              <Route path="/schemes" element={<SchemesExplorer />} />
              <Route path="/grievances" element={<GrievancePortal />} />
              <Route path="/officer" element={<OfficerDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>

          {/* AI Chatbot Assistant floating on all pages */}
          <ChatbotWidget language={language} />

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
