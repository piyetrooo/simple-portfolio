import './App.css'
import About from './components/About'
import Navbar from './components/Navbar'
import Experience from './components/Experience'
import Hobbies from './components/Hobbies'
import Contact from './components/Contact'
import Footer from './components/Footer'



function App() {
  

  return (
    <>
     <Navbar />

      <main id="top">
        <About />
        <Experience />
        <Hobbies />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
