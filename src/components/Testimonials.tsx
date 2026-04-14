import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mariana Silva",
    location: "Rio de Janeiro",
    text: "Eu me sentia muito inchada no final do dia. Em 3 dias seguindo as receitas, minhas roupas já vestem melhor. Prático demais!",
    image: "/mariana.webp",
  },
  {
    name: "Carla Mendes",
    location: "São Paulo",
    text: "As receitas são deliciosas! Nem parece que estou focada em desinchar. O bônus da lista de compras me ajudou muito a economizar.",
    image: "/carla.webp",
  },
  {
    name: "Ricardo Oliveira",
    location: "Curitiba",
    text: "Finalmente algo que consigo fazer rápido antes de ir para o trabalho. Me sinto muito mais leve e com energia.",
    image: "/ricardo.webp",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black mb-4 uppercase tracking-tight">
            QUEM AMOU COMPROU❤️
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
            >
              <Card className="h-full border border-slate-100 shadow-md bg-white relative">
                <Quote className="absolute top-6 right-6 text-primary/10 w-12 h-12" />
                <CardContent className="pt-8 pb-8 flex flex-col items-center text-center">
                  <div className="flex gap-1 mb-4 justify-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="italic text-muted-foreground mb-8 relative z-10">
                    "{t.text}"
                  </p>
                  <div className="flex flex-col items-center gap-4">
                    <img 
                      src={t.image} 
                      alt={t.name} 
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary/20 shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-bold text-lg">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
