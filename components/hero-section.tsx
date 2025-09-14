import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/hero-travel.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
          Your Journey, Our Responsibility
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-pretty max-w-3xl mx-auto">
          Affordable, Safe & Comfortable Travel Solutions for Every Adventure
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-3">
            Book Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-foreground bg-transparent"
          >
            <Play className="mr-2 h-5 w-5" />
            View Packages
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-secondary">500+</div>
            <div className="text-sm md:text-base">Happy Customers</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-secondary">50+</div>
            <div className="text-sm md:text-base">Destinations</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-secondary">10+</div>
            <div className="text-sm md:text-base">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-secondary">24/7</div>
            <div className="text-sm md:text-base">Support</div>
          </div>
        </div>
      </div>
    </section>
  )
}
