import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { VideoPortfolio } from "@/components/video-portfolio"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <VideoPortfolio />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </main>
  )
}
