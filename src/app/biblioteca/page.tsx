export default function BibliotecaPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <span className="material-symbols-outlined text-primary text-6xl mb-6">menu_book</span>
      <h1 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">Biblioteca Táctica</h1>
      <p className="text-on-surface-variant max-w-lg mx-auto text-lg mb-8">
        Módulo en construcción. Aquí encontrarás los manuales de tácticas, manejo de objeciones y la teoría completa del método "Si te calentás, perdés".
      </p>
      <a href="/" className="bg-transparent border border-outline-variant text-on-surface hover:bg-surface-container-high py-3 px-6 uppercase tracking-widest text-sm font-bold transition-all">
        Volver al Inicio
      </a>
    </div>
  );
}
