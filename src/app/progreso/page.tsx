export default function ProgresoPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center mb-10">
      <span className="material-symbols-outlined text-[#0057FF] text-6xl mb-6">analytics</span>
      <h1 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">Dashboard de Progreso</h1>
      <p className="text-on-surface-variant max-w-lg mx-auto text-lg mb-8">
        Módulo en construcción. Visualización de tus métricas de firmeza, reactividad y claridad en las últimas negociaciones simuladas.
      </p>
      
      <div className="w-full max-w-2xl bg-surface-container-low p-8 brutalist-border relative overflow-hidden text-left mt-8">
        <h3 className="font-headline text-xl font-bold uppercase mb-6 text-primary">Estadísticas Previas</h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-label">
              <span className="text-on-surface-variant uppercase tracking-widest">Resistencia a la Presión</span>
              <span className="text-white font-bold">Incompleto</span>
            </div>
            <div className="h-2 w-full bg-surface-container-highest"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
