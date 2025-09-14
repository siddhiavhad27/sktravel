import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Car, Bus, Users, MapPin, Plane, Calendar } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Car,
      title: "Vehicle Rentals",
      description: "Wide range of vehicles from cars to luxury buses for all group sizes",
      features: ["AC/Non-AC Options", "Experienced Drivers", "24/7 Support", "Competitive Rates"],
    },
    {
      icon: MapPin,
      title: "Customized Tours",
      description: "Personalized tour packages designed according to your preferences",
      features: ["Flexible Itineraries", "Local Expertise", "Budget-Friendly", "All Inclusive"],
    },
    {
      icon: Users,
      title: "Group Travel",
      description: "Specialized services for corporate events and large group travels",
      features: ["Corporate Packages", "Event Management", "Group Discounts", "Professional Service"],
    },
    {
      icon: Calendar,
      title: "Pilgrimage Trips",
      description: "Spiritual journeys to sacred destinations with complete arrangements",
      features: ["Religious Sites", "Comfortable Stay", "Guided Tours", "Prayer Facilities"],
    },
    {
      icon: Plane,
      title: "Airport Services",
      description: "Reliable pick-up and drop services to all major airports",
      features: ["On-Time Service", "Flight Tracking", "Meet & Greet", "Luggage Assistance"],
    },
    {
      icon: Bus,
      title: "Family Trips",
      description: "Special packages designed for family vacations and outings",
      features: ["Child-Friendly", "Safety First", "Entertainment", "Memorable Experiences"],
    },
  ]

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive travel solutions tailored to meet all your transportation and tour needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow group">
              <CardHeader>
                <service.icon className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
