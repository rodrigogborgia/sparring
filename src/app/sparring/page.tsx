"use client";
import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "model";
  content: string;
}

interface CoachFeedback {
  situationAnalysis: string;
  specificAdvice: string;
  firmeza: number;
  claridad: number;
}

export default function SparringPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Mirá, no me hagas perder el tiempo con rodeos. Los números que presentaste no cierran por ningún lado. Si no bajás la expectativa de valuación un 15%, esta charla se termina acá mismo."
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const [reactivity, setReactivity] = useState(84);
  const [coachFeedback, setCoachFeedback] = useState<CoachFeedback>({
    situationAnalysis: "El oponente está usando una Ancla de Valuación agresiva para desestabilizarte.",
    specificAdvice: "No cedas terreno todavía. Aplicá un 'Voseo' de autoridad.",
    firmeza: 42,
    claridad: 78
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    const newMessages: Message[] = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const res = await fetch("/api/sparring", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          conversationHistory: messages
        })
      });

      const data = await res.json();
      
      if (data.error) {
        alert(data.error);
        setIsLoading(false);
        return;
      }

      setMessages([...newMessages, { role: "model", content: data.reply }]);
      setReactivity(data.reactivityScore || 50);
      if (data.aiCoachFeedback) {
        setCoachFeedback(data.aiCoachFeedback);
      }
    } catch (error) {
      console.error(error);
      alert("Hubo un error de conexión con el simulador.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
      {/* Header Section */}
      <section className="col-span-1 lg:col-span-12 mb-4">
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none mb-2">
          Sparring: Preparación para <span className="text-primary-container">Adquisición Regional</span>
        </h1>
        <p className="font-body text-on-surface-variant max-w-2xl text-lg">
          Simulación de alta fidelidad basada en la metodología BorgIA. Tu contraparte está programada para resistir concesiones inmediatas.
        </p>
      </section>

      {/* Main Simulation View */}
      <section className="col-span-1 lg:col-span-8 flex flex-col gap-6">
        {/* AI Opponent Persona Card */}
        <div className="bg-surface-container-low border-l-4 border-primary-container p-6 md:p-8 relative overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,87,255,0.15)] group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
            <span className="material-symbols-outlined text-[100px] md:text-[120px]" style={{ fontVariationSettings: "'FILL' 1" }}>person_search</span>
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-label tracking-[0.2em] uppercase text-primary">Persona Identificada</span>
              <div className="h-px flex-grow bg-outline-variant/30"></div>
            </div>
            
            <div className="flex justify-between items-start mb-4">
              <h2 className="font-headline text-3xl md:text-4xl font-bold uppercase tracking-tight">El Inflexible</h2>
              
              <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 border-2 border-primary-container rounded-full overflow-hidden bg-surface-container-highest flex items-center justify-center p-1">
                 <div className="w-full h-full bg-surface-container rounded-full flex items-center justify-center text-primary-container font-headline font-bold text-2xl">
                    IA
                 </div>
              </div>
            </div>
            
            <p className="font-body text-on-surface mb-8 leading-relaxed max-w-xl md:text-lg flex-grow">
              "{messages[messages.length - 1]?.role === "model" ? messages[messages.length - 1].content : messages[messages.length - 2]?.content || ''}"
            </p>

            {/* Reactivity Meter */}
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-end">
                <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Nivel de Reactividad</span>
                <span className={`font-headline text-2xl font-bold ${reactivity > 70 ? 'text-red-500' : reactivity > 40 ? 'text-yellow-500' : 'text-green-500'} transition-colors duration-500`}>{reactivity}%</span>
              </div>
              <div className="h-3 w-full bg-surface-container-highest overflow-hidden">
                <div 
                  className={`h-full relative transition-[width,background-color] duration-1000 ease-out ${reactivity > 70 ? 'bg-red-500' : reactivity > 40 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                  style={{ width: `${reactivity}%` }}
                >
                  <div className="absolute -right-1 top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
                </div>
              </div>
              <p className="text-[10px] font-label uppercase text-outline text-right tracking-tighter">
                Estado: {reactivity > 70 ? "Zona Roja Detectada" : reactivity > 40 ? "Zona Amarilla - Tensión" : "Zona Verde - Diálogo"}
              </p>
            </div>

            {/* Tactical Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={() => setInput("...")}
                className="bg-primary-container text-on-primary-container py-4 font-label font-bold uppercase tracking-widest hover:bg-primary transition-colors flex items-center justify-center gap-2 active:scale-95"
              >
                <span className="material-symbols-outlined text-sm">pause_circle</span>
                Silencio Táctico
              </button>
              <button 
                onClick={() => setInput("Me gustaría entender mejor qué parte de la propuesta te genera más inquietud.")}
                className="border border-outline-variant/30 text-on-surface py-4 font-label font-bold uppercase tracking-widest hover:bg-surface-container-high hover:border-outline-variant transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span className="material-symbols-outlined text-sm">question_exchange</span>
                Pregunta Calibrada
              </button>
            </div>
          </div>
        </div>

        {/* Interaction History & Input */}
        <div className="bg-surface-container-lowest p-6 border border-outline-variant/10 flex flex-col h-[400px]">
          <div ref={scrollRef} className="flex-grow overflow-y-auto space-y-6 mb-6 pr-2 custom-scrollbar">
            {messages.map((msg, index) => (
              <div key={index} className={`flex gap-4 items-start ${msg.role === 'user' ? 'opacity-80' : ''}`}>
                <div className={`w-8 h-8 shrink-0 flex items-center justify-center text-[10px] font-bold ${msg.role === 'user' ? 'bg-surface-container-high text-outline' : 'bg-primary-container text-on-primary-container shadow-[0_0_15px_rgba(0,87,255,0.3)]'}`}>
                  {msg.role === 'user' ? 'YOU' : 'AI'}
                </div>
                <div className="flex-grow">
                  <p className={`text-sm font-body ${msg.role === 'user' ? 'text-on-surface-variant italic' : 'text-on-surface'}`}>
                    "{msg.content}"
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-4 items-start animate-pulse">
                <div className="w-8 h-8 shrink-0 bg-primary-container flex items-center justify-center text-[10px] font-bold text-on-primary-container shadow-[0_0_15px_rgba(0,87,255,0.3)]">AI</div>
                <div className="flex-grow space-y-2 py-1 flex items-center h-8">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu respuesta negociador (mantén el margen, no cedas por emoción)..."
              disabled={isLoading}
              className="flex-grow bg-surface-container-high border border-outline-variant/30 text-on-surface px-4 py-3 font-body text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-outline-variant"
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              className="bg-primary text-on-primary aspect-square flex items-center justify-center hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">send</span>
            </button>
          </form>
        </div>
      </section>

      {/* Sidebar / AI Coach Feedback */}
      <aside className="col-span-1 lg:col-span-4 space-y-6">
        {/* AI Coach Feedback Panel */}
        <div className="bg-surface-container-high p-6 md:p-8 border-t-2 border-primary relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors duration-500"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6 text-primary">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </div>
              <span className="font-headline font-bold uppercase tracking-tighter text-lg">AI Coach Feedback</span>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <h4 className="font-label text-[10px] uppercase tracking-[0.2em] text-outline flex items-center gap-2">
                  <span className="w-1 h-3 bg-outline inline-block"></span> Análisis de Situación
                </h4>
                <p className="font-body text-sm leading-relaxed text-on-surface bg-surface-container-lowest p-4 border border-outline-variant/10 shadow-inner">
                  {isLoading ? <span className="text-outline-variant italic">Analizando tu última jugada...</span> : coachFeedback.situationAnalysis}
                </p>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-label text-[10px] uppercase tracking-[0.2em] text-outline flex items-center gap-2">
                  <span className="w-1 h-3 bg-tertiary-container inline-block"></span> Consejo Específico
                </h4>
                <div className="bg-surface-container-lowest p-5 border-l-2 border-tertiary relative overflow-hidden group-hover:shadow-[inset_4px_0_0_rgba(193,54,0,1)] transition-shadow duration-300">
                  <p className="font-body text-sm text-on-surface leading-snug relative z-10">
                    {isLoading ? <span className="text-outline-variant italic">Generando contraestrategia...</span> : coachFeedback.specificAdvice}
                  </p>
                </div>
              </div>
              
              <div className="pt-6 border-t border-outline-variant/20">
                <h4 className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-5">Métricas de Desempeño</h4>
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-label">
                      <span className="text-on-surface-variant font-medium">Firmeza Directiva</span>
                      <span className="text-on-surface font-bold">{coachFeedback.firmeza}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-container-highest overflow-hidden">
                      <div className="h-full bg-white transition-[width] duration-1000 ease-out" style={{ width: `${coachFeedback.firmeza}%` }}></div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-label">
                      <span className="text-on-surface-variant font-medium">Claridad Empática</span>
                      <span className="text-on-surface font-bold">{coachFeedback.claridad}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-container-highest overflow-hidden">
                      <div className="h-full bg-white transition-[width] duration-1000 ease-out" style={{ width: `${coachFeedback.claridad}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preparation Summary Card */}
        <div className="bg-surface-container p-6 relative overflow-hidden group">
          <img 
            alt="Architectural workspace" 
            className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-luminosity group-hover:scale-105 transition-transform duration-[10s] ease-linear" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_3iaT7eNsigzW8MFLTe1-TtcEFlW1X-JnxXo_z0lll5JTx9fEmTGFvgC3Zgv_vEDvf1oQlD5hGN754qbkDq2GU4uXVvT3S97lhH0hObycUFJhd41khdHu2jRMro1Wpot0_o73cUItbfKGJ_wSXYGuttC_F-LNZ5-t3WhU2GOogbThbLYqPCjRU4nRLTlqVldh__EUN_81_hiUJHN6TyN0_h2X0jK0o19pRJJtiH5WzNK03ZBt12z6LrmCp5U8dI7uT_RpbK4d0ps"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent opacity-80"></div>
          <div className="relative z-10">
            <h5 className="font-headline text-lg font-bold uppercase mb-4 flex items-center justify-between">
              Resumen del Briefing
              <span className="material-symbols-outlined text-outline-variant text-[20px]">description</span>
            </h5>
            <ul className="text-xs space-y-3 text-on-surface-variant font-label">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 mt-1 bg-primary shrink-0 shadow-[0_0_5px_rgba(0,195,255,0.5)]"></div>
                <span className="leading-snug"><strong className="text-white">META:</strong> No bajar del 12% de ROI. Defender margen.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 mt-1 bg-error shrink-0 shadow-[0_0_5px_rgba(255,100,100,0.5)]"></div>
                <span className="leading-snug"><strong className="text-white">RIESGO:</strong> Salida del socio fundador (Urgencia artificial).</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 mt-1 bg-outline-variant shrink-0"></div>
                <span className="leading-snug"><strong className="text-white">ESTRATEGIA:</strong> Silencio táctico frente a objeciones irreales.</span>
              </li>
            </ul>
          </div>
        </div>
      </aside>
      
      {/* Required for custom scrollbar in Tailwind */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #131313;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #2a2a2a;
          border-radius: 0;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #434656;
        }
      `}} />
    </div>
  );
}
