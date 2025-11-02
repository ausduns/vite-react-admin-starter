import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Builder from './pages/Builder'
import AppGenerator from './pages/AppGenerator'
import Output from './pages/Output'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/app-generator" element={<AppGenerator />} />
          <Route path="/output" element={<Output />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
