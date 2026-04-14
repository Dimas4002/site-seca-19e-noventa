import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Calendar, Coffee } from "lucide-react";

const bonuses = [
  {
    id: "01",
    title: "Lista de Compras Inteligente",
    description: "Vá ao mercado sabendo exatamente o que comprar para economizar tempo e dinheiro.",
    value: "R$ 17,00",
    icon: ShoppingCart,
  },
  {
    id: "02",
    title: "Planner Semanal Seca & Desincha",
    description: "Organize suas refeições da semana e mantenha o foco sem esforço.",
    value: "R$ 27,00",
    icon: Calendar,
  },
  {
    id: "03",
    title: "Guia de Chás e Sucos Detox",
    description: "Bebidas naturais que aceleram o metabolismo e potencializam o desinchaço.",
    value: "R$ 19,00",
    icon: Coffee,
  },
];

export default function Bonus() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-6 py-2 text-green-700 border-green-200 bg-green-50 rounded-full font-bold uppercase tracking-wider">
            GRATUITO PARA VOCÊ
          </Badge>
          <h2 className="text-3xl md:text-4xl font-black mb-4 flex items-center justify-center gap-1">
            🎁Bônus Exclusivos (GRÁTIS)
          </h2>
          <p className="text-slate-600 font-bold text-sm max-w-lg mx-auto uppercase leading-relaxed">
            LEVANDO HOJE VOCÊ GANHA TODOS ESTES PRESENTES SEM CUSTO ADICIONAL.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-12">
          {bonuses.map((bonus, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center gap-6 p-8 rounded-3xl hover:bg-primary/5 transition-colors group border border-transparent hover:border-primary/10"
            >
              <div className="flex-shrink-0 w-20 h-20 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                <bonus.icon size={40} />
              </div>
              <div className="flex-1 w-full">
                <div className="flex flex-col items-center gap-4 mb-4">
                  <h3 className="text-2xl font-bold text-foreground uppercase tracking-tight">BÔNUS {bonus.id}: {bonus.title}</h3>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground line-through">{bonus.value}</span>
                    <Badge className="bg-green-500 hover:bg-green-600 text-white font-bold">GRÁTIS HOJE</Badge>
                  </div>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
                  {bonus.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
