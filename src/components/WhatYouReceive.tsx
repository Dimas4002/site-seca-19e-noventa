import { Card, CardContent } from "@/components/ui/card";
import { Utensils, Clock, Infinity, Smartphone } from "lucide-react";

const items = [
  {
    title: "30 Receitas Selecionadas",
    description: "Cardápio estratégico para café da manhã, almoço, jantar e lanches que combatem a retenção de líquidos.",
    icon: Utensils,
  },
  {
    title: "Guia de Preparo Simplificado",
    description: "Passo a passo detalhado para quem não tem tempo a perder.",
    icon: Clock,
  },
  {
    title: "Acesso Vitalício",
    description: "O material é seu para sempre, para consultar quando e onde quiser.",
    icon: Infinity,
  },
  {
    title: "Formato Digital (PDF)",
    description: "Layout otimizado para leitura no celular ou tablet.",
    icon: Smartphone,
  },
];

export default function WhatYouReceive() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">O que você vai receber</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <Card key={index} className="h-full border-2 border-primary shadow-md hover:shadow-lg transition-shadow bg-background/50">
              <CardContent className="pt-8 pb-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
