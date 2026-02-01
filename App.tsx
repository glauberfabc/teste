
import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, Gift, ShieldCheck, Clock, Lock } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <ScrollingBanner />
      <Hero />
      <PainPoints />
      <Categories />
      <TargetAudience />
      <Offer />
      <Bonuses />
      <Warranty />
      <FinalCTA />
      <Footer />
    </div>
  );
};

const ScrollingBanner: React.FC = () => (
  <div className="bg-[#C49615] text-white py-2 overflow-hidden whitespace-nowrap shadow-md z-50 relative">
    <div className="animate-marquee inline-block">
      <span className="mx-4 font-bold text-lg tracking-wider">¡SOLO POR HOY +12 LIBROS GRATIS!</span>
      <span className="mx-4 font-bold text-lg tracking-wider">¡SOLO POR HOY +12 LIBROS GRATIS!</span>
      <span className="mx-4 font-bold text-lg tracking-wider">¡SOLO POR HOY +12 LIBROS GRATIS!</span>
      <span className="mx-4 font-bold text-lg tracking-wider">¡SOLO POR HOY +12 LIBROS GRATIS!</span>
      <span className="mx-4 font-bold text-lg tracking-wider">¡SOLO POR HOY +12 LIBROS GRATIS!</span>
      <span className="mx-4 font-bold text-lg tracking-wider">¡SOLO POR HOY +12 LIBROS GRATIS!</span>
    </div>
  </div>
);

const Hero: React.FC = () => (
  <header className="hero-gradient min-h-screen flex flex-col items-center justify-center text-center px-4 py-20">
    <div className="max-w-4xl mx-auto">
      <span className="text-primary font-semibold tracking-widest uppercase mb-4 block">Chef Isabella Conti</span>
      <h1 className="font-display text-5xl md:text-7xl mb-6 leading-tight text-accent-brown dark:text-white">
        DOMINA LOS SECRETOS DE LA <br />
        <span className="italic text-primary">PANADERÍA SALUDABLE</span> <br />
        EN 7 DÍAS
      </h1>
      <p className="text-xl mb-8 font-light text-gray-700 dark:text-gray-300 tracking-wide">
        SIN GLUTEN · SIN AZÚCARES · SIN LACTOSA
      </p>
      <div className="flex flex-col items-center space-y-4">
        <a
          href="#offer"
          className="bg-primary hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg transform transition hover:scale-105"
        >
          ¡QUIERO EMPEZAR AHORA!
        </a>
        <div className="flex flex-col items-center">
          <div className="flex text-yellow-500 mb-1">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
          </div>
          <p className="text-sm opacity-80 italic">Únete a más de 12,000 familias felices</p>
        </div>
      </div>
    </div>
  </header>
);

const PainPoints: React.FC = () => (
  <section className="bg-black text-white py-16 px-4 text-center">
    <h2 className="font-display text-3xl md:text-4xl mb-8 font-bold">
      ¿TODO TE SALE <span className="text-red-600">SECO</span> Y <br /> <span className="text-red-600">SIN SABOR?</span>
    </h2>
    <img
      alt="Pan seco y sin sabor"
      className="w-full max-w-xl mx-auto rounded-lg shadow-xl mb-8 object-cover h-56 md:h-72"
      src="/dry_bread.jpg"
    />
  </section>
);

const Categories: React.FC = () => {
  const categories = [
    { title: "Pan de molde", img: "/pan de molde.png" },
    { title: "Pastas", img: "/pasta.png" },
    { title: "Croissant", img: "/croisant.png" },
    { title: "Pan de Navidad", img: "/navidad.png" },
    { title: "Pan rústico", img: "/pan rustico.png" },
    { title: "Pizzas", img: "/pizza.png" },
    { title: "Empanadas", img: "/empanadas.png" },
    { title: "Budines", img: "/Budines.png" }
  ];

  return (
    <section className="py-20 px-4 bg-white dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-display text-4xl mb-2 text-accent-brown dark:text-accent-gold font-bold">Aprendé las <span className="text-[#C49615]">técnicas correctas</span></h2>
        <p className="font-display text-4xl mb-12 text-gray-600 dark:text-gray-400 font-bold">Y disfrutá tus comidas favoritas <span className="text-[#C49615]">toda tu vida.</span></p>
        <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="space-y-3">
              <div className="overflow-hidden rounded-xl aspect-square shadow-md">
                <img alt={cat.title} className="w-full h-full object-cover hover:scale-110 transition duration-500" src={cat.img} />
              </div>
              <p className="font-semibold text-accent-brown dark:text-white uppercase text-sm tracking-tighter">{cat.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TargetAudience: React.FC = () => (
  <section className="py-20 px-4 bg-accent-brown text-white">
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
      <div className="md:w-1/2">
        <img
          alt="Healthy lifestyle"
          className="rounded-2xl shadow-2xl"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_cfDlx1n8ExrqIveeMC5EoSGqiwMqlQ6u9eqoKVDXsj7bIBEu8umjljeZOvztLluyDDkzVhljwrLUf2tqn3bND7eYDaG1lHvuacREFdYM2shWnMNQiNrxw5O-ewEZYICRXbp3Dg2Z1DH6RYSwUormK3M8JYIpJuiiW9Y1ZTPqpEEokIXBUkotsEzLsqntuB2wTkU0izO3_2HCnh4l9qpWKtczkhNcqOaEDd3H24EEEBK736q7olKyc4qnnaA8of3BiNFVrGcEdvY"
        />
      </div>
      <div className="md:w-1/2 space-y-6">
        <h2 className="font-display text-4xl leading-tight">Esta guía es para vos si...</h2>
        <ul className="space-y-4">
          {[
            <>Buscás una alimentación <span className="font-bold">sin gluten, sin lácteos</span> y natural.</>,
            <>Te privás de todo porque siempre tenés <span className="font-bold">distensión abdominal</span>.</>,
            <>No sabés como <span className="font-bold">reemplazar la harina</span> en tus recetas.</>,
            <>Querés un estilo de vida sano <span className="font-bold">sin perder el sabor</span>.</>
          ].map((text, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

const Offer: React.FC = () => (
  <section className="py-24 px-4 bg-background-light dark:bg-background-dark" id="offer">
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="font-display text-4xl md:text-5xl mb-12 text-accent-brown dark:text-accent-gold">Tu Biblioteca de Panadería Saludable</h2>
      <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
        <div className="md:w-1/2 relative">
          <div className="bg-white p-4 rounded-xl shadow-2xl dark:bg-zinc-800">
            <img
              alt="Ebook Mockup"
              className="w-full h-auto rounded shadow"
              src="/libros.png"
            />
            <div className="absolute -top-4 -right-4 bg-red-600 text-white p-4 rounded-full font-bold shadow-xl animate-bounce leading-tight">
              OFERTA<br />HOY
            </div>
          </div>
        </div>
        <div className="md:w-1/2 text-left space-y-6">
          <h3 className="text-3xl font-display font-bold text-accent-brown dark:text-white">Mi Panadería Saludable</h3>
          <p className="text-lg opacity-80">Incluye guía paso a paso, más de 400 recetas y 12 bonos exclusivos de regalo.</p>
          <div className="border-t border-b border-gray-200 dark:border-zinc-700 py-6">
            <p className="text-gray-500 line-through text-xl">Precio regular: $69</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-primary">$29</span>
            </div>
            <p className="text-sm text-green-600 dark:text-green-400 font-bold mt-2">¡Ahorrás un 60% hoy!</p>
          </div>
          <button className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-5 px-8 rounded-xl text-2xl shadow-xl transition-all hover:scale-[1.02]">
            ¡COMPRAR AHORA!
          </button>
          <div className="pt-6 border-t border-gray-100 dark:border-zinc-800">
            <div className="flex flex-wrap justify-center md:justify-start gap-4 opacity-70 grayscale items-center">
              <span className="text-xs uppercase font-bold tracking-widest text-gray-400">Pagos Seguros:</span>
              <Lock size={20} className="text-gray-400" />
            </div>
            <p className="text-xs text-center md:text-left mt-4 text-gray-400 flex items-center gap-1">
              <ShieldCheck size={14} /> Pago seguro garantizado por SSL de 256 bits
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Bonuses: React.FC = () => {
  const bonuses = [
    { title: "Guía de Ensaladas Detox", val: "14", desc: "Complementa tus harinas con nutrientes esenciales y frescura.", img: "/ensaladas.png" },
    { title: "Dulces Sin Remordimiento", val: "13.9", desc: "Postres exquisitos endulzados naturalmente para toda la familia.", img: "/dulces.png" },
    { title: "Checklist de Cocina", val: "12", desc: "Organiza tus ingredientes y tiempos como un profesional.", img: "/plan.png" }
  ];

  return (
    <section className="py-20 px-4 bg-orange-50 dark:bg-zinc-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block p-4 bg-orange-100 dark:bg-zinc-800 rounded-full mb-4">
            <Gift className="text-primary" size={48} />
          </div>
          <h2 className="font-display text-4xl text-accent-brown dark:text-accent-gold">¡Además llevate estos regalos GRATIS!</h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 italic">Sólo si comprás en las próximas 24 horas</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bonuses.map((bonus, idx) => (
            <div key={idx} className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-lg border border-orange-100 dark:border-zinc-700">
              <img alt={bonus.title} className="w-full aspect-video object-cover rounded-lg mb-4" src={bonus.img} />
              <h4 className="font-bold text-lg mb-2">{bonus.title}</h4>
              <p className="text-sm opacity-70 mb-4">{bonus.desc}</p>
              <div className="text-primary font-bold text-sm">VALOR: ${bonus.val} <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs ml-2">GRATIS</span></div>
            </div>
          ))}
        </div>
        <div className="mt-16 bg-accent-brown p-8 rounded-3xl text-center text-white">
          <p className="text-xl mb-4">Valor total de los bonos: <span className="line-through opacity-70">$39.9</span></p>
          <h3 className="text-3xl font-display font-bold text-accent-gold mb-6">SOLO POR HOY: GRATIS</h3>
          <a href="#offer" className="inline-block bg-primary hover:bg-orange-600 text-white font-bold py-4 px-12 rounded-full text-xl shadow-lg transition-transform hover:scale-105">
            QUIERO MIS BONOS
          </a>
        </div>
      </div>
    </section>
  );
};

const FinalCTA: React.FC = () => {
  const [minutes, setMinutes] = useState(9);
  const [seconds, setSeconds] = useState(58);

  useEffect(() => {
    const timer = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      } else {
        if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          clearInterval(timer);
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [minutes, seconds]);

  return (
    <section className="py-24 px-4 text-center">
      <h2 className="font-display text-4xl mb-6 text-accent-brown dark:text-white">No esperes más para lograr esos resultados</h2>
      <p className="text-xl mb-12 max-w-2xl mx-auto opacity-70">Empieza hoy mismo tu transformación hacia una vida más saludable y deliciosa. El acceso es inmediato tras el pago.</p>
      <div className="flex flex-col items-center gap-6">
        <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-2xl border-2 border-dashed border-primary/30 max-w-lg w-full">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider flex items-center gap-1">
              <Clock size={16} /> Tiempo Restante
            </span>
            <div className="flex gap-2">
              <div className="bg-primary text-white p-2 rounded text-xl font-bold min-w-[40px]">{minutes.toString().padStart(2, '0')}</div>
              <div className="text-xl font-bold self-center">:</div>
              <div className="bg-primary text-white p-2 rounded text-xl font-bold min-w-[40px]">{seconds.toString().padStart(2, '0')}</div>
            </div>
          </div>
          <button className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-5 rounded-xl text-2xl shadow-xl transition-all hover:scale-[1.02]">
            ¡ACCEDER AHORA!
          </button>
        </div>
        <div className="flex items-center gap-2 text-sm opacity-60">
          <ShieldCheck size={18} className="text-green-600" />
          Garantía de satisfacción de 60 días o te devolvemos tu dinero.
        </div>
      </div>
    </section>
  );
};

const Warranty: React.FC = () => (
  <section className="py-16 px-4 bg-white dark:bg-zinc-900 border-t border-b border-gray-100 dark:border-zinc-800">
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
      <div className="md:w-1/3 flex justify-center">
        <img
          src="/garantia_espanol_1_comrpimira.webp"
          alt="Garantía de satisfacción"
          className="w-48 md:w-full max-w-[200px]"
        />
      </div>
      <div className="md:w-2/3 space-y-4">
        <h2 className="font-display text-3xl font-bold text-accent-brown dark:text-accent-gold">Garantía segura de 60 días</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          Probá el manual durante 60 días. <br className="hidden md:block" />
          Si sentís que no es para vos, te devolvemos el 100% del dinero.
        </p>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="py-12 px-4 border-t border-gray-100 dark:border-zinc-800 text-center">
    <div className="max-w-6xl mx-auto opacity-50 text-xs space-y-4">
      <p>© 2024 Isabella Conti - Panadería Saludable. Todos los derechos reservados.</p>
      <p className="max-w-3xl mx-auto">
        Este sitio no es parte del sitio web de Facebook o Facebook Inc. Además, este sitio NO está respaldado por Facebook de ninguna manera. FACEBOOK es una marca registrada de FACEBOOK, Inc.
      </p>
      <div className="flex justify-center gap-6 font-semibold">
        <a className="hover:text-primary transition-colors" href="#">Privacidad</a>
        <a className="hover:text-primary transition-colors" href="#">Términos</a>
        <a className="hover:text-primary transition-colors" href="#">Contacto</a>
      </div>
    </div>
  </footer>
);

export default App;
