import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './components/Home'



function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-neutral-800">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
           
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
