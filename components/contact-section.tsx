"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Clock } from "lucide-react"

export function ContactSection() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Adresa",
      details: ["Hraniční 102", "Most - Souš", "Česká republika"],
    },
    {
      icon: Phone,
      title: "Telefon",
      details: ["+420 476 441 863", "+420 476 708 745"],
    },
  ]

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-orange-400 mb-6 text-balance">
              Kontaktujte nás
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Máte otázky o našich produktech nebo chcete navštívit naši prodejnu? Rádi vám pomůžeme a poradíme s
              výběrem.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <info.icon className="h-6 w-6 text-orange-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-orange-400 mb-2">{info.title}</h3>
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-muted-foreground text-sm">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="h-6 w-6 text-orange-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-orange-400 mb-4">Otevírací doba</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center py-2 border-b border-border/50">
                            <span className="font-medium text-card-foreground">Objednávky</span>
                            <span className="text-muted-foreground">Po-Pá: 2:00 - 12:00</span>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-border/50">
                            <span className="font-medium text-card-foreground">Výdej</span>
                            <span className="text-muted-foreground">Po-Pá: 5:00 - 12:00</span>
                          </div>
                          <div className="flex justify-between items-center py-2">
                            <span className="font-medium text-card-foreground">Sobota</span>
                            <span className="text-muted-foreground">5:00 - 7:30</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Map */}
              <Card className="overflow-hidden">
                <div className="h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2559.8!2d13.6358!3d50.5031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470a1f8b8b8b8b8b%3A0x8b8b8b8b8b8b8b8b!2sHrani%C4%8Dn%C3%AD%20102%2C%20434%2001%20Most-Sou%C5%A1!5e0!3m2!1scs!2scz!4v1234567890123!5m2!1scs!2scz"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Mapa prodejny BUFIJO - Most - Souš, Hraniční 102"
                  />
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-orange-400 mb-6">Napište nám</h3>
                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-card-foreground mb-2">
                        Jméno
                      </label>
                      <Input id="firstName" placeholder="Vaše jméno" />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-card-foreground mb-2">
                        Příjmení
                      </label>
                      <Input id="lastName" placeholder="Vaše příjmení" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-card-foreground mb-2">
                      Email
                    </label>
                    <Input id="email" type="email" placeholder="vas@email.cz" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-card-foreground mb-2">
                      Telefon
                    </label>
                    <Input id="phone" type="tel" placeholder="+420 123 456 789" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-card-foreground mb-2">
                      Zpráva
                    </label>
                    <Textarea id="message" placeholder="Vaše zpráva nebo dotaz..." rows={5} />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 text-lg font-semibold rounded-lg bg-orange-400 hover:bg-orange-500 text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                  >
                    Odeslat zprávu
                  </button>
                  <div className="mt-8 text-center">
                    <img
                      src="/images/family-enjoying-sandwiches.png"
                      alt="Děti si pochutnávají na našich chlebíčcích"
                      className="w-full max-w-md mx-auto rounded-lg shadow-md"
                    />
                    <p className="text-sm text-muted-foreground mt-3 italic">Naše produkty si oblíbily celé rodiny</p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
