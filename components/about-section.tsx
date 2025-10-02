import { Card, CardContent } from "@/components/ui/card"
import { Award, Heart, Leaf, Users } from "lucide-react"

export function AboutSection() {
  const values = [
    {
      icon: Heart,
      title: "Letitá tradice",
      description: "Více než 35 let předáváme řemeslné dovednosti z generace na generaci.",
    },
    {
      icon: Leaf,
      title: "Místní suroviny",
      description: "Spolupracujeme pouze s ověřenými místními dodavateli a farmáři.",
    },
    {
      icon: Award,
      title: "Prémiová kvalita",
      description: "Každý produkt prochází přísnou kontrolou kvality a chuti.",
    },
    {
      icon: Users,
      title: "Osobní přístup",
      description: "Každému zákazníkovi věnujeme individuální péči a pozornost.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-orange-400 mb-6 text-balance">
              Náš příběh plný chuti
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Od roku 1985 vytváříme výjimečné lahůdky s láskou k tradici a respektem k přírodě. Naše rodinná firma se
              specializuje na výrobu prémiových specialit z nejkvalitnějších surovin.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Generated%20Image%20September%2009%2C%202025%20-%2010_49AM-3zRKRmwJGxjhzugQCrGahmwXr1hLCK.png"
                alt="Usměvavá zaměstnankyně s krabicí čerstvých lahůdek v profesionální kuchyni"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-orange-400">Řemeslná výroba s moderním přístupem</h3>
              <p className="text-muted-foreground leading-relaxed">
                Kombinujeme tradiční postupy s moderními technologiemi, abychom vám přinesli to nejlepší z obou světů.
                Každý den začínáme s čerstvými surovinami a končíme s produkty, na které jsme hrdí.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Naše speciality vznikají v malých šaržích s důrazem na detail a autentickou chuť. Věříme, že kvalita se
                nedá uspěchat, a proto si na každý produkt dáváme čas.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-orange-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-card-foreground mb-2">{value.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
