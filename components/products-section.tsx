import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

export function ProductsSection() {
  const products = [
    {
      name: "Croissanty",
      description: "Chutné croissanty s různou náplní",
      price: "20 ks za 499 Kč",
      image: "/images/croissant-veky-mozzarela.png",
      badge: "Oblíbené",
      rating: 4.9,
    },
    {
      name: "Hamburgery",
      description: "Bouře chutí v tradiční pochoutce",
      price: "12 ks za 999 Kč",
      image: "/images/hamburger-maly.png",
      badge: "Tradiční",
      rating: 4.8,
    },
    {
      name: "Chlebíčky",
      description: "Česká specialita. S vejcem, se sýrem, šunkou...",
      price: "od 18 Kč",
      image: "/images/chlebicky-platter.png",
      badge: "Bestseller",
      rating: 4.7,
    },
    {
      name: "Pomazánky",
      description: "Delikátní pomazánky v mnoha variacích",
      price: "od 89 Kč",
      image: "/images/homemade-spreads.png",
      badge: "Vyhledávané",
      rating: 4.9,
    },
    {
      name: "Obložené mísy",
      description: "Oblíbená pochoutka - různé druhy",
      price: "od 196 Kč",
      image: "/images/misy.png",
      badge: "Oblíbené",
      rating: 4.6,
    },
    {
      name: "Saláty",
      description: "Čerstvé saláty připravované denně z kvalitních surovin",
      price: "od 65 Kč",
      image: "/images/salaty.png",
      badge: "Čerstvé",
      rating: 4.8,
    },
  ]

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-orange-400 mb-6 text-balance">
              Naše speciality
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Objevte široký výběr řemeslných lahůdek vyrobených s láskou a péčí. Každý produkt je jedinečný a plný
              autentické chuti.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {products.map((product, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">{product.badge}</Badge>
                  <div className="absolute top-3 right-3 bg-white/90 rounded-full px-2 py-1 flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium">{product.rating}</span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-card-foreground mb-2 text-center">{product.name}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-center">{product.description}</p>
                  <div className="flex items-center justify-center">
                    <span className="text-lg font-bold text-orange-400">{product.price}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" className="px-8 py-3 bg-transparent">
              Zobrazit všechny produkty
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
