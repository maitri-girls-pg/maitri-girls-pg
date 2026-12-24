import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import About from './components/About.jsx'
import Rooms from './components/Rooms.jsx'
import Facilities from './components/Facilities.jsx'
import Food from './components/Food.jsx'
import VideoTour from './components/VideoTour.jsx'
import Gallery from './components/Gallery.jsx'
import Rules from './components/Rules.jsx'
import Reviews from './components/Reviews.jsx'
import Location from './components/Location.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import FloatingBar from './components/FloatingBar.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Rooms />
        <Facilities />
        <Food />
        <VideoTour />
        <Gallery />
        <Rules />
        <Reviews />
        <Location />
        <Faq />
      </main>
      <Footer />
      <FloatingBar />
    </>
  )
}
