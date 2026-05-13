import { useEffect, useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Images
import logoPath from "@assets/logoe_1778302761966.jpg";
import img1 from "@assets/sei_1778302761967.jpg";
import img2 from "@assets/top_1778302761968.jpg";
import img3 from "@assets/manequim_1778302761969.jpg";
import img4 from "@assets/premium_1778302761969.jpg";
import img5 from "@assets/mm_1778302761970.jpg";
import img6 from "@assets/teste_1778302761971.jpg";
import img7 from "@assets/modelo_1778302761972.jpg";
import img8 from "@assets/manequin_1778302761972.jpg";
import img9 from "@assets/222_1778302761973.jpg";
import img10 from "@assets/clientef_1778302761973.jpg";
import img11 from "@assets/ate_1778302761974.jpg";
import img12 from "@assets/clientee_1778302761975.jpg";
import img13 from "@assets/cliente_1778302761975.jpg";
import img14 from "@assets/cli_1778302761976.jpg";
import img15 from "@assets/manequ1_1778302761976.jpg";
import img16 from "@assets/client_1778302761976.jpg";

const galleryImages = [
  img1, img2, img3, img4, img5, img6, img7, img8,
  img9, img10, img11, img12, img13, img14, img15, img16
];

const queryClient = new QueryClient();

const WHATSAPP_URL = "https://wa.me/244940409910";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logoPath} alt="Ateliê Helda Style & Glamour" className="h-10 w-10 md:h-12 md:w-12 object-cover rounded-full" />
          <span className="font-serif font-semibold text-lg md:text-xl tracking-wide">Helda Style</span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo("sobre")} className="text-sm uppercase tracking-widest hover:text-primary transition-colors">Sobre Nós</button>
          <button onClick={() => scrollTo("servicos")} className="text-sm uppercase tracking-widest hover:text-primary transition-colors">Serviços</button>
          <button onClick={() => scrollTo("galeria")} className="text-sm uppercase tracking-widest hover:text-primary transition-colors">Galeria</button>
          <button onClick={() => scrollTo("depoimentos")} className="text-sm uppercase tracking-widest hover:text-primary transition-colors">Depoimentos</button>
          <Button onClick={() => scrollTo("contacto")} className="rounded-none bg-primary hover:bg-primary/90 text-primary-foreground uppercase tracking-widest text-xs h-12 px-6">
            Contacto
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 -mr-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-background shadow-lg border-t border-border flex flex-col p-6 gap-6 md:hidden"
        >
          <button onClick={() => scrollTo("sobre")} className="text-left text-lg font-serif">Sobre Nós</button>
          <button onClick={() => scrollTo("servicos")} className="text-left text-lg font-serif">Serviços</button>
          <button onClick={() => scrollTo("galeria")} className="text-left text-lg font-serif">Galeria</button>
          <button onClick={() => scrollTo("depoimentos")} className="text-left text-lg font-serif">Depoimentos</button>
          <Button onClick={() => scrollTo("contacto")} className="w-full rounded-none bg-primary text-primary-foreground h-12">
            Contacto
          </Button>
        </motion.div>
      )}
    </nav>
  );
}

function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const services = [
    "Preparação de Noivas", "Vestidos de Noivado", "Becas e Togas",
    "Batismo", "Uniformes da Igreja", "Vestidos Personalizados",
    "Moda Feminina Elegante", "Roupas para Eventos", "Ajustes e Personalizações"
  ];

  const testimonials = [
    { quote: "Atendimento maravilhoso e acabamento perfeito.", author: "Maria Matondo" },
    { quote: "Meu vestido ficou exatamente como eu sonhei.", author: "Fátima Oliveira" },
    { quote: "Elegância e profissionalismo em cada detalhe.", author: "Cecília da Cruz" },
    { quote: "A melhor escolha para o meu dia especial!", author: "Anabela Costa" }
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50" style={{ scaleX }} />
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img src={img7} alt="Background" className="w-full h-full object-cover object-center" />
        </div>
        <div className="container mx-auto px-4 relative z-20 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif mb-6 drop-shadow-lg"
          >
            ATELIÊ HELDA<br/>
            <span className="text-secondary italic text-5xl md:text-7xl lg:text-8xl">Style & Glamour</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl lg:text-2xl font-light tracking-wide max-w-2xl mx-auto mb-10 drop-shadow-md"
          >
            Elegância, glamour e sofisticação para os seus momentos especiais.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button asChild size="lg" className="h-14 px-8 text-sm uppercase tracking-widest rounded-none bg-primary hover:bg-primary/90 text-primary-foreground min-w-[240px]">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-14 px-8 text-sm uppercase tracking-widest rounded-none border-white text-white hover:bg-white hover:text-black min-w-[240px]">
              <a href="#servicos" onClick={(e) => { e.preventDefault(); document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' }); }}>Ver Serviços</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Sobre Nós */}
      <section id="sobre" className="py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-serif mb-8 text-foreground">Sobre Nós</h2>
              <div className="w-16 h-[1px] bg-primary mx-auto mb-10" />
              <p className="text-lg md:text-2xl leading-relaxed text-muted-foreground font-light">
                No Ateliê Helda Style & Glamour transformamos sonhos em realidade através da elegância, sofisticação e criatividade. Trabalhamos com dedicação para criar peças únicas e especiais para cada cliente.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-6 text-foreground">Nossos Serviços</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto" />
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group p-8 border border-border bg-background flex flex-col items-center justify-center text-center hover:border-primary transition-colors duration-500 min-h-[160px]"
              >
                <h3 className="font-serif text-xl group-hover:text-primary transition-colors duration-300">{service}</h3>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: services.length * 0.05 }}
              className="group p-8 border border-primary bg-primary/5 flex flex-col items-center justify-center text-center hover:bg-primary hover:text-white transition-colors duration-500 min-h-[160px]"
            >
              <h3 className="font-serif text-xl italic">E Muito Mais...</h3>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="galeria" className="py-24 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-6 text-foreground">Nossa Galeria</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto" />
          </motion.div>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "50px" }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden cursor-pointer group break-inside-avoid"
                onClick={() => setLightboxImg(img)}
              >
                <img src={img} alt={`Galeria ${idx + 1}`} loading="lazy" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4" onClick={() => setLightboxImg(null)}>
          <button className="absolute top-6 right-6 text-white/70 hover:text-white" onClick={() => setLightboxImg(null)}>
            <X className="w-8 h-8" />
          </button>
          <img src={lightboxImg} alt="Lightbox" className="max-w-full max-h-full object-contain" />
        </div>
      )}

      {/* Depoimentos */}
      <section id="depoimentos" className="py-24 md:py-32 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-6 text-foreground">O Que Dizem Nossos Clientes</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((test, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-background p-10 border border-border text-center flex flex-col items-center justify-center"
              >
                <p className="font-serif text-lg md:text-xl italic mb-6 text-foreground leading-relaxed">"{test.quote}"</p>
                <span className="uppercase tracking-widest text-xs text-primary font-semibold">— {test.author}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-24 md:py-32">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-serif mb-6 text-foreground">Entre em Contacto</h2>
              <p className="text-lg text-muted-foreground mb-10 font-light">
                Fale connosco e transforme o seu sonho em realidade.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MessageCircle className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-2">WhatsApp</h4>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors text-lg">
                      +244 940 409 910
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-2">Telefones Alternativos</h4>
                    <div className="flex flex-col gap-2">
                      <a href="tel:+244925951713" className="text-muted-foreground hover:text-primary transition-colors text-lg">+244 925 951 713</a>
                      <a href="tel:+244931734906" className="text-muted-foreground hover:text-primary transition-colors text-lg">+244 931 734 906</a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card p-8 md:p-10 border border-border"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm uppercase tracking-widest text-muted-foreground">Nome Completo</label>
                  <Input className="rounded-none border-border bg-background h-12 focus-visible:ring-primary" placeholder="Seu nome" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm uppercase tracking-widest text-muted-foreground">Telefone</label>
                  <Input className="rounded-none border-border bg-background h-12 focus-visible:ring-primary" placeholder="Seu telefone" type="tel" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm uppercase tracking-widest text-muted-foreground">Mensagem</label>
                  <Textarea className="rounded-none border-border bg-background min-h-[120px] focus-visible:ring-primary resize-none" placeholder="Como podemos ajudar?" />
                </div>
                <Button type="button" className="w-full h-14 rounded-none bg-primary hover:bg-primary/90 text-primary-foreground uppercase tracking-widest text-sm mt-4">
                  Enviar Mensagem
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16">
        <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center">
          <img src={logoPath} alt="Logo" className="w-16 h-16 rounded-full mb-6 opacity-90 grayscale" />
          <h3 className="font-serif text-2xl mb-8">ATELIÊ HELDA STYLE & GLAMOUR</h3>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm uppercase tracking-widest text-background/60">
            <button onClick={() => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Sobre</button>
            <button onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Serviços</button>
            <button onClick={() => document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Galeria</button>
            <button onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Contacto</button>
          </div>

          <p className="text-background/40 text-sm font-light">
            © 2025 ATELIÊ HELDA STYLE & GLAMOUR — Elegância e Glamour para Cada Momento.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={WHATSAPP_URL} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform z-50"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
