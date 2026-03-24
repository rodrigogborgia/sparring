export default function SimuladorPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <span className="material-symbols-outlined text-primary text-6xl mb-6">model_training</span>
      <h1 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">Simulador de Entornos</h1>
      <p className="text-on-surface-variant max-w-lg mx-auto text-lg mb-8">
        Módulo en construcción. Configuración de escenarios multivariables para prepararte antes del Sparring final de alta tensión.
      </p>
      <a href="/sparring" className="bg-primary text-on-primary hover:bg-white py-3 px-6 uppercase tracking-widest text-sm font-bold transition-all mt-4">
        Ir al Sparring Directo
      </a>
    </div>
  );
}
