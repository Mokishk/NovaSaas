import { Hero } from '../components/sections/Hero'
import { Features } from '../components/sections/Features'
import { About } from '../components/sections/About'
import { Services } from '../components/sections/Services'
import { Testimonials } from '../components/sections/Testimonials'
import { Contact } from '../components/sections/Contact'

export function Home() {
  return (
    <main className="flex-1 w-full flex flex-col items-center">
      <div className="w-full">
        <Hero />
        <Features />
        <About />
        <Services />
        <Testimonials />
        <Contact />
      </div>
    </main>
  )
}
