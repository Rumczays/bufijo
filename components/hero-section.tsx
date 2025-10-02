import { Star } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/artisanal-delicatessen-spread-with-charcuterie--ch.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-2">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#D9A86B] text-[#D9A86B]" />
              ))}
            </div>
          </div>
          <div className="mb-6">
            <span style={{ color: "#D9A86B" }} className="font-medium">
              Řemeslná kvalita od roku 1990
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
            BUFIJO s.r.o.
            <span className="block" style={{ color: "#D9A86B" }}>
              Tradiční lahůdky plné chuti
            </span>
          </h1>

          <p
            className="text-xl md:text-2xl mb-8 text-pretty max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#D9A86B" }}
          >
            Objevte autentické chutě našich řemeslných specialit vyrobených z nejkvalitnějších místních surovin podle
            tradičních receptur.
          </p>
        </div>
      </div>
    </section>
  )
}
