import { BrowserRouter, Routes, Route } from "react-router-dom"
import RootLayout from "./layouts/RootLayout"
import LandingPage from "./pages/LandingPage"
import SettingsPage from "./pages/SettingsPage"
import DashboardPage from "./pages/DashboardPage"
import SavedPage from "./pages/SavedPage"
import DigestPage from "./pages/DigestPage"
import ProofPage from "./pages/ProofPage"
import TestPage from "./pages/TestPage"
import ShipPage from "./pages/ShipPage"

function App() {
  return (
    <BrowserRouter>
      <RootLayout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/digest" element={<DigestPage />} />
          <Route path="/proof" element={<ProofPage />} />
          <Route path="/jt/07-test" element={<TestPage />} />
          <Route path="/jt/08-ship" element={<ShipPage />} />
        </Routes>
      </RootLayout>
    </BrowserRouter>
  )
}

export default App
