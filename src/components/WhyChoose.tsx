import { Droplets, Zap, Wallet, Heart } from "lucide-react";

const reasons = [
  {
    title: "Foco no Inchaço",
    description: "Diferente de livros de dieta comuns, focamos em ingredientes que ajudam seu corpo a eliminar toxinas e líquidos acumulados.",
    icon: Droplets,
  },
  {
    title: "Zero Complexidade",
    description: "Receitas criadas para quem não sabe cozinhar ou tem uma rotina corrida.",
    icon: Zap,
  },
  {
    title: "Economia Real",
    description: "Ingredientes que você já tem em casa ou encontra no mercado da esquina.",
    icon: Wallet,
  },
  {
    title: "Sabor de Verdade",
    description: "Esqueça a comida sem graça. Aqui você come bem e se sente satisfeito.",
    icon: Heart,
  },
];

export default function WhyChoose() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 order-2 lg:order-1">
            <div className="space-y-10">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="flex items-start gap-6"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <reason.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{reason.title}</h3>
                    <p className="text-muted-foreground leading-relaxed max-w-lg">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 order-1 lg:order-2">
            <div className="mb-8">
              <img 
                src="/destaque.webp" 
                alt="Destaque" 
                className="w-full h-auto rounded-3xl shadow-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-10">
              <span className="text-primary">★</span> Por que escolher este produto
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
