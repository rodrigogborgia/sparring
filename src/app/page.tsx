export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="mb-16">
        <div className="max-w-2xl mb-10">
          <p className="text-[#0057FF] font-black tracking-[0.2em] text-xs uppercase mb-4">MERCADO ARGENTINO</p>
          <h2 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-6">
            CONVERTITE EN UN NEGOCIADOR PRO.
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed max-w-md border-l-2 border-[#0057FF] pl-4">
            Hola <span className="text-white font-bold">Vendedor</span>, ¿listo para cerrar ese trato hoy? Elevá tus ventas con estrategias de alto impacto.
          </p>
        </div>
        {/* Main CTA Area */}
        <div className="relative bg-white text-black p-8 md:p-12 brutalist-shadow">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-headline text-3xl md:text-4xl font-bold mb-8 leading-tight uppercase tracking-tighter">
                Tu próximo gran acuerdo empieza acá.
              </h3>
              <a href="/sparring" className="bg-[#0057FF] hover:bg-black text-white font-bold py-5 px-10 transition-all flex items-center justify-center md:justify-start gap-3 w-fit mx-auto md:mx-0 uppercase tracking-widest text-sm active:scale-95">
                Empezar a Negociar
                <span className="material-symbols-outlined">rocket_launch</span>
              </a>
            </div>
            <div className="hidden md:block w-1/3">
              <img 
                alt="Business Success" 
                className="w-full grayscale contrast-150" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsvpNeFM8GsU_Ojz2TdUKCExGcWfMfcvCDQjqX6r7LYQ9lPzEcI_5R63lJFxL8S87ttp2jRkFZ68qq9Ho7k29CzO_FKCwo4BjatsvUfzrHTTXtibk32iAGsWB-Uohcgdn50IERC_pTYvQ9d76gsVvXDOuO7wgDkjQmId8kbs_Uj47dESMJC3_Y8T1wXyNz-Nldq2r0cRRpOB47Vz5F36MfdqBEwrgY5_84WgmxmU_tVSEPxpl2CKtDFtDyMK2rWaJsgcu49GHrEoM"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Insights Section */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
          <h3 className="font-headline text-2xl font-bold tracking-tighter uppercase">TU PROGRESO EDITORIAL</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Large Feature Card */}
          <div className="md:col-span-2 bg-[#1b1b1b] p-8 brutalist-border relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0057FF]/10 blur-3xl -mr-16 -mt-16 group-hover:bg-[#0057FF]/20 transition-all"></div>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-[#0057FF] mb-6 text-3xl">trending_up</span>
              <h4 className="font-headline text-2xl font-bold mb-3 tracking-tight uppercase">Simulador de Cierre</h4>
              <p className="text-on-surface-variant leading-relaxed max-w-lg mb-8">Practicá tácticas de persuasión en tiempo real con nuestra IA entrenada en contextos reales.</p>
              <div className="flex items-center gap-4">
                <a href="/sparring" className="bg-[#0057FF] text-white py-2 px-6 uppercase text-xs font-bold tracking-widest hover:opacity-80 transition-opacity">
                  Entrar al Sparring
                </a>
              </div>
            </div>
          </div>
          {/* Vertical Card */}
          <div className="bg-white text-black p-8 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 border-2 border-black flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-black text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>lightbulb</span>
            </div>
            <h4 className="font-headline text-lg font-bold uppercase tracking-tighter mb-4">Tip del Día</h4>
            <p className="text-sm font-medium leading-relaxed italic">"Si te calentás, perdés. El que se enoja en la mesa deja el margen sobre ella."</p>
          </div>
        </div>
      </section>
    </>
  );
}
