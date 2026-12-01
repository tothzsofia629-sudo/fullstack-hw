import { Navigate, NavLink, Route, Routes } from 'react-router'
import { AlertsPage } from './pages/AlertsPage.tsx'
import { SensorDetailPage } from './pages/SensorDetailPage.tsx'
import { SensorsPage } from './pages/SensorsPage.tsx'

function App() {
  return (
    <>
      <header>
        <h1>IoT Monitoring</h1>
        <nav>
          <NavLink to="/sensors">Sensors</NavLink>
          <NavLink to="/alerts">Alerts</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/sensors" element={<SensorsPage />} />
          <Route path="/sensors/:sensorId" element={<SensorDetailPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="*" element={<Navigate to="/sensors" replace />} />
        </Routes>
      </main>
    </>
  )
}

export default App
