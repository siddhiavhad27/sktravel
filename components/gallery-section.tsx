"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const galleryImages = [
    {
      src: "/images/luxury-bus.jpg",
      alt: "Luxury Tour Bus",
      category: "Vehicles",
    },
    {
      src: "/images/goa-beach.jpg",
      alt: "Family at Goa Beach",
      category: "Destinations",
    },
    {
      src: "/images/mahabaleshwar.jpg",
      alt: "Mahabaleshwar Tour",
      category: "Tours",
    },
    {
      src: "/images/family-car.jpg",
      alt: "Family Car Rental",
      category: "Vehicles",
    },
    {
      src: "/images/shirdi-temple.jpg",
      alt: "Shirdi Pilgrimage",
      category: "Pilgrimage",
    },
    {
      src: "/images/mumbai-gateway.jpg",
      alt: "Mumbai City Tour",
      category: "Destinations",
    },
    {
      src: "/images/lonavala-waterfall.jpg",
      alt: "Lonavala Waterfalls",
      category: "Destinations",
    },
    {
      src: "/images/group-tour.jpg",
      alt: "Happy Customers",
      category: "Tours",
    },
    {
      src: "/images/rajasthan-desert.jpg",
      alt: "Rajasthan Desert Safari",
      category: "Adventures",
    },
  ]

  return (
    <section id="gallery" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Travel Gallery</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Explore our collection of memorable moments and beautiful destinations
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <Card
              key={index}
              className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow group"
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="relative">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                <div className="absolute bottom-4 left-4 bg-black px-3 py-2 rounded-md">
                  <p className="font-semibold text-white text-sm" style={{ color: "#ffffff" }}>
                    {image.alt}
                  </p>
                  <p className="text-xs text-white/90" style={{ color: "#e5e5e5" }}>
                    {image.category}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <Button
                variant="ghost"
                size="icon"
                className="absolute -top-12 right-0 text-white hover:bg-white/20"
                onClick={() => setSelectedImage(null)}
              >
                <X className="h-6 w-6" />
              </Button>
              <img
                src={selectedImage || "/placeholder.svg"}
                alt="Gallery Image"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
