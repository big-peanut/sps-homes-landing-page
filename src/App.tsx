import { CustomCursor } from './components/CustomCursor'
import { Footer } from './components/Footer'
import { LeadModal } from './components/LeadModal'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { LeadModalProvider } from './lib/lead-modal'
import { ThemeProvider } from './lib/theme'
import { Hero } from './sections/Hero'
import { LeadCapture } from './sections/LeadCapture'
import { OurPresence } from './sections/OurPresence'
import { OurPromise } from './sections/OurPromise'
import { OurPurpose } from './sections/OurPurpose'

function App() {
  useSmoothScroll()

  return (
    <ThemeProvider>
      <LeadModalProvider>
        <Preloader />
        <div className="grain" />
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <OurPromise />
          <OurPurpose />
          <OurPresence />
          <LeadCapture />
        </main>
        <Footer />
        <LeadModal />
      </LeadModalProvider>
    </ThemeProvider>
  )
}

export default App
