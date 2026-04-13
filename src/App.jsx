import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Philosophy } from './components/Philosophy'
import { Pairings } from './components/Pairings'
import { MenuHighlights } from './components/MenuHighlights'
import { Gallery } from './components/Gallery'
import { PrivateDining } from './components/PrivateDining'
import { Journal } from './components/Journal'
import { Reservation } from './components/Reservation'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <Pairings />
        <MenuHighlights />
        <Gallery />
        <PrivateDining />
        <Journal />
        <Reservation />
      </main>
      <Footer />
    </>
  )
}
