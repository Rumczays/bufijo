import { Facebook, Instagram, Twitter, Phone } from "lucide-react"

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ]

  const quickLinks = [
    { name: "O nás", href: "#about" },
    { name: "Produkty", href: "#products" },
    { name: "Galerie", href: "#gallery" },
    { name: "Kontakt", href: "#contact" },
  ]

  const productCategories = [
    { name: "Croissanty", href: "#" },
    { name: "Uzené speciality", href: "#" },
    { name: "Chlebíčky", href: "#" },
    { name: "Domácí zavařeniny", href: "#" },
    { name: "Obložené mísy", href: "#" },
    { name: "Saláty", href: "#" },
  ]

  return (
    <footer className="bg-orange-400 text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <span className="text-xl font-bold text-foreground">BUFIJO - výrobna lahůdek</span>
              </div>
              <p className="mb-6 leading-relaxed max-w-md text-foreground">
                Více než 35 let plníme Vaše přání i žaludky. Naše firma je zárukou kvality pro Vaše mlsné jazýčky.
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm text-foreground">+420 476 441 863</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm text-foreground">+420 476 708 745</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-foreground">Rychlé odkazy</h3>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="hover:text-accent transition-colors text-sm text-foreground"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Categories */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-foreground">Naše produkty</h3>
              <ul className="space-y-2">
                {productCategories.map((category, index) => (
                  <li key={index}>
                    <a
                      href={category.href}
                      className="hover:text-accent transition-colors text-sm text-foreground"
                    >
                      {category.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-primary-foreground/20 mt-12 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-sm mb-4 md:mb-0 text-foreground text-center items-center justify-center">
                © 2025 BUFIJO s.r.o. Všechna práva vyhrazena.
              </p>

              {/* Social Links */}
              <div className="flex items-center space-x-4">{socialLinks.map((social, index) => null)}</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
