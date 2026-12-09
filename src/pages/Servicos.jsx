import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Key, Building2, BarChart3, FileCheck, Settings, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import CTASection from '../components/home/CTASection';

const services = [
  { icon: Home, title: 'Compra de Imóveis', desc: 'Assessoria completa para encontrar e adquirir o imóvel ideal. Análise de mercado, negociação e acompanhamento jurídico.', color: 'bg-blue-500/10 text-blue-600' },
  { icon: Key, title: 'Venda de Imóveis', desc: 'Estratégia profissional de marketing e divulgação para vender seu imóvel pelo melhor preço, no menor tempo possível.', color: 'bg-green-500/10 text-green-600' },
  { icon: Building2, title: 'Aluguel', desc: 'Administração completa de locações, incluindo captação de inquilinos, contratos e acompanhamento mensal.', color: 'bg-purple-500/10 text-purple-600' },
  { icon: BarChart3, title: 'Consultoria Imobiliária', desc: 'Orientação estratégica para investimentos imobiliários, análise de mercado e tendências para maximizar retornos.', color: 'bg-amber-500/10 text-amber-600' },
  { icon: FileCheck, title: 'Avaliação de Imóveis', desc: 'Avaliação profissional e precisa do valor de mercado do seu imóvel com metodologia reconhecida.', color: 'bg-red-500/10 text-red-600' },
  { icon: Settings, title: 'Administração de Imóveis', desc: 'Gestão completa do seu patrimônio imobiliário, incluindo manutenção, cobrança e relacionamento com locatários.', color: 'bg-teal-500/10 text-teal-600' },
];

export default function Servicos() {
  return (
    <div className="pt-20">
      <div className="bg-[#0F172A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Soluções Completas</span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mt-3 mb-4">Nossos Serviços</h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">Oferecemos soluções completas para todas as suas necessidades imobiliárias</p>
          </motion.div>
        </div>
      </div>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-8 border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl ${s.color} flex items-center justify-center mb-5`}>
                <s.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{s.desc}</p>
              <Link to="/contato" className="inline-flex items-center gap-2 text-accent text-sm font-medium hover:gap-3 transition-all">
                Saiba mais <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mortgage Calculator */}
      <MortgageSection />
      <CTASection />
    </div>
  );
}

function MortgageSection() {
  const [valor, setValor] = React.useState(500000);
  const [entrada, setEntrada] = React.useState(100000);
  const [taxa, setTaxa] = React.useState(9.5);
  const [anos, setAnos] = React.useState(30);

  const financiado = valor - entrada;
  const taxaMensal = taxa / 100 / 12;
  const meses = anos * 12;
  const parcela = financiado * (taxaMensal * Math.pow(1 + taxaMensal, meses)) / (Math.pow(1 + taxaMensal, meses) - 1);

  const fmt = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v);

  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">Simulador</span>
          <h2 className="font-display text-3xl font-bold mt-3">Calcule seu Financiamento</h2>
        </div>
        <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="text-sm font-medium mb-2 block">Valor do Imóvel</label>
              <input type="range" min={100000} max={5000000} step={10000} value={valor} onChange={(e) => setValor(+e.target.value)} className="w-full accent-[hsl(40,52%,55%)]" />
              <span className="text-lg font-bold text-accent">{fmt(valor)}</span>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Entrada</label>
              <input type="range" min={0} max={valor * 0.8} step={10000} value={entrada} onChange={(e) => setEntrada(+e.target.value)} className="w-full accent-[hsl(40,52%,55%)]" />
              <span className="text-lg font-bold text-accent">{fmt(entrada)}</span>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Taxa de Juros (% ao ano)</label>
              <input type="range" min={5} max={15} step={0.5} value={taxa} onChange={(e) => setTaxa(+e.target.value)} className="w-full accent-[hsl(40,52%,55%)]" />
              <span className="text-lg font-bold">{taxa}%</span>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Prazo (anos)</label>
              <input type="range" min={5} max={35} step={1} value={anos} onChange={(e) => setAnos(+e.target.value)} className="w-full accent-[hsl(40,52%,55%)]" />
              <span className="text-lg font-bold">{anos} anos</span>
            </div>
          </div>
          <div className="bg-[#2f3033] rounded-xl p-6 text-center">
            <p className="text-white/80 text-sm mb-1">
              Parcela estimada
            </p>
            <p className="text-3xl font-display font-bold text-accent">
              {fmt(parcela)}
              <span className="text-base text-white/80">/mês</span>
            </p>
            <p className="text-white/60 text-xs mt-2">
              *Simulação aproximada. Valores sujeitos a análise de crédito.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
