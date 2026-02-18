import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import PortfolioItem from './pages/PortfolioItem'
import Life from './pages/Life'
import LifePost from './pages/LifePost'
import Resume from './pages/Resume'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:id" element={<PortfolioItem />} />
        <Route path="/life" element={<Life />} />
        <Route path="/life/:id" element={<LifePost />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </Layout>
  )
}
