import { Navigate, Route, Routes } from 'react-router'
import { SensorsPage } from './pages/SensorsPage.tsx'

function App() {
  return (
    <>
      <header>
        <h1>IoT Monitoring</h1>
      </header>
      <main>
        <Routes>
          <Route path="/sensors" element={<SensorsPage />} />
          <Route path="*" element={<Navigate to="/sensors" replace />} />
        </Routes>
      </main>
    </>
  )
}

export default App
