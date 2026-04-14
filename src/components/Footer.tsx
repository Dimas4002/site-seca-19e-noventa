import { Mail, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-primary">Seca & Desincha</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Transformando vidas através de uma alimentação leve, prática e saborosa. Comece sua jornada de leveza hoje mesmo.
            </p>
            <div className="flex gap-4">
              {/* Social links removed as requested */}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest">Suporte</h4>
            <div className="flex items-center gap-3 text-white/60 hover:text-primary transition-colors cursor-pointer">
              <Mail size={18} />
              <span className="text-sm">suportecentrodetoxbrasil@gmail.com</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-white/40">Aviso Legal</h4>
            <p className="text-[10px] text-white/40 leading-relaxed">
              Este produto não substitui o acompanhamento médico ou nutricional. Resultados podem variar de pessoa para pessoa. Consulte sempre um profissional de saúde antes de iniciar qualquer mudança drástica na sua dieta.
            </p>
          </div>
        </div>
        
        <div className="pt-8 border-top border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-white/30">
            © 2026 – Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-[10px] text-white/30">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
