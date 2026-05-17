import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import WhyChooseUs from './components/WhyChooseUs'
import BlogSection from './components/BlogSection'
import Gallery from './components/Gallery'
import CtaFinal from './components/CtaFinal'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <Gallery />
        <WhyChooseUs />
        <BlogSection />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

export default App
