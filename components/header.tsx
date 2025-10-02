"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-card/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-25 h-25 flex items-center justify-center">
              <Image
                src="/images/bufijo-complete-logo.png"
                alt="BUFIJO Lahůdky Logo"
                width={100}
                height={100}
                className="w-25 h-25"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-foreground hover:text-primary transition-colors">
              Domů
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              O nás
            </a>
            <a href="#products" className="text-foreground hover:text-primary transition-colors">
              Produkty
            </a>
            <a href="#gallery" className="text-foreground hover:text-primary transition-colors">
              Galerie
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Kontakt
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-foreground hover:text-primary transition-colors">
                Domů
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">
                O nás
              </a>
              <a href="#products" className="text-foreground hover:text-primary transition-colors">
                Produkty
              </a>
              <a href="#gallery" className="text-foreground hover:text-primary transition-colors">
                Galerie
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">
                Kontakt
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
