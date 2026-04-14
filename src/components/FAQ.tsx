import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Como recebo o material?",
    answer: "Logo após a confirmação do pagamento, você recebe o link de acesso no seu e-mail cadastrado.",
  },
  {
    question: "O material é digital?",
    answer: "Sim, é um eBook em PDF que você pode abrir no celular, computador ou tablet.",
  },
  {
    question: "Preciso de ingredientes caros?",
    answer: "Não! Todas as receitas usam ingredientes simples e acessíveis que você encontra em qualquer mercado.",
  },
  {
    question: "Funciona para iniciantes?",
    answer: "Sim! O passo a passo é ultra simples, feito justamente para quem não tem prática na cozinha ou tem pouco tempo.",
  },
  {
    question: "Tem garantia?",
    answer: "Com certeza! Você tem 7 dias para testar as receitas e ver os resultados.",
  },
];

export default function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black mb-4 flex items-center justify-center gap-1">
            <span className="text-red-600">❓</span>Perguntas Frequentes
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
        </div>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="bg-white px-6 rounded-2xl border-none shadow-sm">
              <AccordionTrigger className="text-left font-bold hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
