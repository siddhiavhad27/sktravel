import { Card, CardContent } from "@/components/ui/card"
import { Shield, Heart, Users, Award } from "lucide-react"

export function AboutSection() {
  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Your safety is our top priority with experienced drivers and well-maintained vehicles.",
    },
    {
      icon: Heart,
      title: "Customer Satisfaction",
      description: "We go above and beyond to ensure every journey exceeds your expectations.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Our experienced team provides personalized service for all your travel needs.",
    },
    {
      icon: Award,
      title: "Quality Service",
      description: "Award-winning service with attention to detail in every aspect of your journey.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">About Shree Sadguru Krupa Travels</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            With over a decade of experience in the travel industry, we have been creating memorable journeys for
            families, groups, and individuals across India.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">Our Story</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Founded with a vision to make travel accessible and enjoyable for everyone, Shree Sadguru Krupa Travels
              has grown from a small local service to a trusted name in the travel industry.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We specialize in customized tour packages, vehicle rentals, and pilgrimage trips, ensuring that every
              journey is safe, comfortable, and memorable.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our commitment to excellence and customer satisfaction has earned us the trust of hundreds of happy
              travelers who return to us for their travel needs.
            </p>
          </div>
          <div className="relative">
            <img
              src="/placeholder-lkwu5.png"
              alt="Happy travelers with our team"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
