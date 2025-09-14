"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: "Rajesh Sharma",
      location: "Mumbai",
      rating: 5,
      text: "Excellent service! The Goa trip was perfectly organized. The driver was professional and the vehicle was very comfortable. Highly recommended!",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Priya Patel",
      location: "Pune",
      rating: 5,
      text: "Amazing experience with Shree Sadguru Krupa Travels. The Shirdi pilgrimage was well-planned and spiritual. Thank you for the wonderful service!",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Amit Kumar",
      location: "Delhi",
      rating: 4,
      text: "Great value for money! The Mahabaleshwar package was fantastic. Beautiful locations, comfortable stay, and excellent coordination throughout.",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Sunita Joshi",
      location: "Nashik",
      rating: 5,
      text: "Professional and reliable service. Our family trip to Lonavala was memorable. The team took care of every detail. Will definitely book again!",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Vikram Singh",
      location: "Jaipur",
      rating: 5,
      text: "Outstanding service for our corporate group tour. Everything was well-organized and on time. The team is very professional and courteous.",
      image: "/placeholder.svg?height=80&width=80",
    },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">What Our Customers Say</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Read testimonials from our satisfied customers who have traveled with us
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <Card className="p-8">
              <CardContent className="text-center">
                <Quote className="h-12 w-12 text-primary mx-auto mb-6 opacity-50" />

                <div className="mb-6">
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < testimonials[currentIndex].rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground mb-6 text-pretty">
                    "{testimonials[currentIndex].text}"
                  </p>
                </div>

                <div className="flex items-center justify-center space-x-4">
                  <img
                    src={testimonials[currentIndex].image || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <h4 className="font-semibold text-lg">{testimonials[currentIndex].name}</h4>
                    <p className="text-muted-foreground">{testimonials[currentIndex].location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur"
              onClick={prevTestimonial}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur"
              onClick={nextTestimonial}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-gray-300"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
