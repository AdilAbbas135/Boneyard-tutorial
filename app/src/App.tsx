import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { LoadingModeProvider } from './components/LoadingMode'
import { HomePage } from './pages/HomePage'
import { BlogPage } from './pages/BlogPage'
import { DashboardPage } from './pages/DashboardPage'

// Boneyard registry. The CLI generates `src/bones/registry.js` after the
// first `npx boneyard-js build`. It is auto-imported here so every
// <Skeleton name="..."> resolves to its captured layout at runtime.
import './bones/registry'

export default function App() {
  return (
    <BrowserRouter>
      <LoadingModeProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
          </Route>
        </Routes>
      </LoadingModeProvider>
    </BrowserRouter>
  )
}
