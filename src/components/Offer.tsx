import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "motion/react";
import { Check, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Offer() {
  const checkoutUrl = "https://pay.cakto.com.br/zsuo6ok_812793";

  return (
    <section className="py-24 bg-white" id="offer">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl border-2 border-orange-500 overflow-hidden">
            <div className="bg-red-600 text-white p-6 text-center">
              <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">OFERTA ESPECIAL</h3>
              <p className="text-sm font-bold opacity-90">Acesso imediato ao material completo + Bônus</p>
            </div>
            
            <div className="p-8 md:p-12">
              <h2 className="text-2xl font-black text-foreground mb-8">Você terá acesso a:</h2>
              
              <ul className="space-y-4 mb-12">
                {[
                  "30 Receitas Estratégicas (PDF)",
                  "Cardápio de Ceia Completa",
                  "Lista de Compras Pronta",
                  "Guia de Economia no Mercado",
                  "Acesso Vitalício",
                  "Atualizações Gratuitas",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <Check size={14} className="text-green-600 stroke-[3]" />
                    </div>
                    <span className="font-medium text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="text-center space-y-4">
                <p className="text-slate-400 font-bold line-through text-lg">De R$ 97,90</p>
                
                <p className="text-green-700 font-black text-2xl tracking-tight">POR APENAS</p>
                
                <div className="flex items-start justify-center gap-1">
                  <span className="text-red-600 font-black text-2xl mt-2">R$</span>
                  <span className="text-7xl font-black text-red-600 tracking-tighter">19</span>
                  <span className="text-3xl font-black text-red-600 mt-2">,90</span>
                </div>

                <div className="inline-block bg-yellow-100 px-4 py-1 rounded-full">
                  <p className="text-yellow-800 font-bold text-sm flex items-center gap-2">
                    Menos que uma pizza! 🍕
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2 pt-2">
                  <div className="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                    <Check size={12} className="text-green-600" />
                    <span className="text-[10px] font-bold text-slate-600 uppercase">Garantia de 7 dias</span>
                  </div>
                </div>

                <div className="pt-4 px-2">
                  <motion.div
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-full max-w-sm mx-auto"
                  >
                    <a 
                      href={checkoutUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={() => {
                        if (typeof window !== "undefined" && (window as any).fbq) {
                          (window as any).fbq('track', 'InitiateCheckout');
                        }
                      }}
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "w-full h-auto py-6 bg-green-500 hover:bg-green-600 text-white rounded-2xl shadow-xl shadow-green-200 flex flex-col gap-1 items-center justify-center px-4"
                      )}
                    >
                      <div className="flex items-center justify-center gap-2 text-base sm:text-xl font-black uppercase text-center leading-tight">
                        <ShoppingCart size={20} className="flex-shrink-0" />
                        <span>QUERO MINHAS RECEITAS AGORA</span>
                      </div>
                      <span className="text-[10px] sm:text-xs font-bold opacity-90">Acesso Imediato e Vitalício</span>
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
