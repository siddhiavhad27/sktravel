import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star } from "lucide-react"

export function PackagesSection() {
  const packages = [
    {
      title: "Goa Beach Paradise",
      image: "/images/goa-beach.jpg",
      duration: "4 Days 3 Nights",
      groupSize: "2-8 People",
      price: "₹15,999",
      rating: 4.8,
      highlights: ["Beach Resorts", "Water Sports", "Local Cuisine", "Nightlife"],
      popular: true,
    },
    {
      title: "Mahabaleshwar Hill Station",
      image: "/images/mahabaleshwar.jpg",
      duration: "3 Days 2 Nights",
      groupSize: "2-6 People",
      price: "₹8,999",
      rating: 4.6,
      highlights: ["Strawberry Farms", "Valley Views", "Cool Climate", "Adventure Activities"],
    },
    {
      title: "Shirdi Pilgrimage",
      image: "/images/shirdi-temple.jpg",
      duration: "2 Days 1 Night",
      groupSize: "Any Size",
      price: "₹4,999",
      rating: 4.9,
      highlights: ["Sai Baba Temple", "Spiritual Experience", "Comfortable Stay", "Guided Tours"],
    },
    {
      title: "Mumbai City Tour",
      image: "/images/mumbai-gateway.jpg",
      duration: "2 Days 1 Night",
      groupSize: "2-10 People",
      price: "₹7,999",
      rating: 4.5,
      highlights: ["Gateway of India", "Marine Drive", "Bollywood Studios", "Street Food"],
    },
    {
      title: "Lonavala Weekend Getaway",
      image: "/images/lonavala-waterfall.jpg",
      duration: "2 Days 1 Night",
      groupSize: "2-8 People",
      price: "₹6,999",
      rating: 4.7,
      highlights: ["Waterfalls", "Hill Views", "Adventure Sports", "Local Delicacies"],
    },
    {
      title: "Rajasthan Royal Tour",
      image: "/images/rajasthan-desert.jpg",
      duration: "7 Days 6 Nights",
      groupSize: "2-12 People",
      price: "₹35,999",
      rating: 4.8,
      highlights: ["Royal Palaces", "Desert Safari", "Cultural Shows", "Heritage Hotels"],
    },
  ]

  return (
    <section id="packages" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Popular Tour Packages</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Discover amazing destinations with our carefully crafted tour packages
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative">
                <img
                  src={pkg.image || "/placeholder.svg"}
                  alt={pkg.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {pkg.popular && <Badge className="absolute top-4 left-4 bg-secondary">Popular</Badge>}
                <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                  <div className="flex items-center">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                    {pkg.rating}
                  </div>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{pkg.title}</CardTitle>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {pkg.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {pkg.groupSize}
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {pkg.highlights.map((highlight, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {highlight}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-primary">{pkg.price}</span>
                    <span className="text-sm text-muted-foreground ml-1">per person</span>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90">Book Now</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Packages
          </Button>
        </div>
      </div>
    </section>
  )
}
