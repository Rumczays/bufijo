"use client"

import { Card } from "@/components/ui/card"

export function GallerySection() {
  const galleryItems = [
    {
      id: 1,
      image: "/images/gallery-1.png",
      title: "Smažené speciality",
    },
    {
      id: 2,
      image: "/images/gallery-2.png",
      title: "Chlebíčky a toasty",
    },
    {
      id: 3,
      image: "/images/gallery-3.png",
      title: "Domácí paštiky",
    },
    {
      id: 4,
      image: "/images/gallery-4.png",
      title: "Krokety a croquettes",
    },
    {
      id: 5,
      image: "/images/gallery-5.png",
      title: "Pečené speciality",
    },
    {
      id: 6,
      image: "/images/gallery-6.png",
      title: "Masné teriny",
    },
    {
      id: 7,
      image: "/images/gallery-7.png",
      title: "Smažené pochoutky",
    },
    {
      id: 8,
      image: "/images/gallery-8.png",
      title: "Čerstvé bagety",
    },
  ]

  return (
    <section id="gallery" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-orange-400 mb-6 text-balance">Naše galerie</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Podívejte se na naše lahůdky a speciality. Každý produkt je připravován s láskou a péčí o detail.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryItems.map((item) => (
              <Card key={item.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 bg-white">
                  
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
