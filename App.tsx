
import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { MOCK_RECIPES } from './constants';
import { Recipe, ChatMessage, Unit, Collection, Review, Ingredient, Instruction, Nutrition } from './types';
import { sendMessageToAI } from './services/geminiService';

// --- ICONS ---
const Icons = {
  Book: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  Search: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Heart: ({ filled }: { filled?: boolean }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={filled ? "text-terracotta fill-current" : "text-stone-400 dark:text-stone-500"}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  ChefHat: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><line x1="6" y1="17" x2="18" y2="17"/></svg>,
  Sparkles: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M9 3v4"/><path d="M3 5h4"/><path d="M3 9h4"/></svg>,
  Clock: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Users: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Scale: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>,
  Send: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  X: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Plus: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Minus: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  ShoppingBag: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>,
  ArrowLeft: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  Star: ({ filled }: { filled?: boolean }) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#fbbf24" : "none"} stroke={filled ? "#fbbf24" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Filter: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  Bookmark: ({ filled }: { filled?: boolean }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  Share: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  Settings: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  Trash: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
  Edit: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>,
  Save: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
  Image: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  Sun: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  Moon: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  Activity: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
};

// --- HELPER COMPONENTS ---

const UnitConverter = ({ 
  isOpen, 
  onClose, 
  initialValue, 
  initialUnit 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  initialValue?: number;
  initialUnit?: Unit;
}) => {
  const [amount, setAmount] = useState<string>(initialValue?.toString() || '1');
  const [fromUnit, setFromUnit] = useState<Unit>(initialUnit || 'xícara');
  const [toUnit, setToUnit] = useState<Unit>('g');
  const [ingredientType, setIngredientType] = useState('farinha');

  // Atualizar quando abrir
  useEffect(() => {
    if (initialValue) setAmount(initialValue.toString());
    if (initialUnit) setFromUnit(initialUnit);
  }, [initialValue, initialUnit, isOpen]);

  if (!isOpen) return null;

  // Gramas por 1 xícara (padrão 240ml)
  const densities: Record<string, number> = {
    // Básicos
    farinha: 120,
    manteiga: 227,
    agua: 240,
    leite: 245,
    oleo: 216,
    ovos: 240, // aprox (líquido)
    
    // Açúcares
    acucar_refinado: 200,
    acucar_mascavo: 220, // compactado
    acucar_confeiteiro: 130,
    mel: 340,
    leite_condensado: 306,

    // Grãos e Pós
    arroz: 185,
    aveia: 90,
    cacau: 90,
    amido: 130, // maizena
    sal: 280, // sal de cozinha
    fermento: 150, // químico
    castanhas: 150 // picadas
  };

  const calculate = () => {
    const val = parseFloat(amount.replace(',', '.'));
    if (isNaN(val)) return '---';

    const density = densities[ingredientType]; // g/xícara

    // 1. Converter tudo para "Xícaras" (Unidade Base de Volume no app)
    // Baseado em 1 xícara = 240ml
    let cups = 0;

    switch (fromUnit) {
      case 'xícara': cups = val; break;
      case 'c. sopa': cups = val / 16; break; // 16 c.sopa = 240ml (15ml cada)
      case 'c. chá': cups = val / 48; break; // 48 c.chá = 240ml (5ml cada)
      case 'ml': cups = val / 240; break;
      case 'l': cups = (val * 1000) / 240; break;
      case 'g': cups = val / density; break; // Mass -> Volume requires density
      case 'kg': cups = (val * 1000) / density; break;
      case 'unidade': return '---';
      default: return '---';
    }

    // 2. Converter de "Xícaras" para Unidade Destino
    let result = 0;

    switch (toUnit) {
      case 'xícara': result = cups; break;
      case 'ml': result = cups * 240; break;
      case 'l': result = (cups * 240) / 1000; break;
      case 'c. sopa': result = cups * 16; break;
      case 'c. chá': result = cups * 48; break;
      case 'g': result = cups * density; break;
      case 'kg': result = (cups * density) / 1000; break;
      default: return '---';
    }

    // Formatação inteligente
    if (result < 0.1 && result > 0) return result.toFixed(3);
    if (result % 1 === 0) return result.toFixed(0);
    return result.toLocaleString('pt-BR', { maximumFractionDigits: 1 });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm animate-fade-in">
      <div className="bg-paper dark:bg-stone-800 p-8 rounded-lg shadow-2xl w-full max-w-sm border-2 border-stone-200 dark:border-stone-700 relative transition-colors duration-300">
        <button onClick={onClose} className="absolute top-4 right-4 p-1 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-full transition dark:text-stone-300"><Icons.X /></button>
        
        <h3 className="font-serif text-2xl font-bold text-stone-800 dark:text-stone-100 flex items-center gap-2 mb-6">
          <Icons.Scale /> Conversor
        </h3>
        
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase text-stone-500 dark:text-stone-400 mb-2 tracking-wider">Ingrediente</label>
            <select 
              value={ingredientType} 
              onChange={(e) => setIngredientType(e.target.value)}
              className="w-full p-3 bg-white dark:bg-stone-700 border border-stone-300 dark:border-stone-600 rounded font-serif text-stone-700 dark:text-stone-200 focus:outline-none focus:ring-2 focus:ring-sage shadow-sm transition-colors"
            >
              <optgroup label="Básicos">
                <option value="farinha">Farinha de Trigo</option>
                <option value="agua">Água</option>
                <option value="leite">Leite</option>
                <option value="manteiga">Manteiga</option>
                <option value="oleo">Óleo</option>
                <option value="ovos">Ovos (Líquido)</option>
              </optgroup>
              <optgroup label="Açúcares">
                <option value="acucar_refinado">Açúcar Refinado</option>
                <option value="acucar_mascavo">Açúcar Mascavo</option>
                <option value="acucar_confeiteiro">Açúcar de Confeiteiro</option>
                <option value="mel">Mel</option>
                <option value="leite_condensado">Leite Condensado</option>
              </optgroup>
              <optgroup label="Grãos e Pós">
                <option value="arroz">Arroz Cru</option>
                <option value="aveia">Aveia em Flocos</option>
                <option value="cacau">Cacau / Chocolate em Pó</option>
                <option value="amido">Amido de Milho (Maizena)</option>
                <option value="sal">Sal de Cozinha</option>
                <option value="fermento">Fermento Químico</option>
                <option value="castanhas">Castanhas/Nozes Picadas</option>
              </optgroup>
            </select>
          </div>

          <div className="flex gap-2">
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-24 p-3 bg-white dark:bg-stone-700 border border-stone-300 dark:border-stone-600 rounded font-bold text-center dark:text-stone-200"
            />
            <select 
              value={fromUnit} 
              onChange={(e) => setFromUnit(e.target.value as Unit)}
              className="flex-1 p-3 bg-white dark:bg-stone-700 border border-stone-300 dark:border-stone-600 rounded dark:text-stone-200"
            >
              <option value="xícara">xícara(s)</option>
              <option value="g">grama(s)</option>
              <option value="ml">ml</option>
              <option value="l">litro(s)</option>
              <option value="kg">kg</option>
              <option value="c. sopa">c. sopa</option>
              <option value="c. chá">c. chá</option>
            </select>
          </div>

          <div className="flex justify-center text-terracotta">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
          </div>

          <div className="flex gap-2 items-center bg-stone-100 dark:bg-stone-900 p-4 rounded-lg border border-stone-200 dark:border-stone-700">
            <span className="flex-1 text-3xl font-serif font-bold text-stone-800 dark:text-stone-100 text-center">{calculate()}</span>
            <select 
              value={toUnit} 
              onChange={(e) => setToUnit(e.target.value as Unit)}
              className="w-24 p-2 bg-transparent border-none font-bold text-stone-600 dark:text-stone-300 focus:ring-0 text-right"
            >
              <option value="g">g</option>
              <option value="xícara">xícara</option>
              <option value="ml">ml</option>
              <option value="l">L</option>
              <option value="kg">kg</option>
              <option value="c. sopa">c. sopa</option>
              <option value="c. chá">c. chá</option>
            </select>
          </div>
          
          <p className="text-[10px] text-stone-500 dark:text-stone-400 mt-2 text-center font-serif italic">
             *Baseado em Xícara Padrão de 240ml. A densidade pode variar conforme marca e compactação.
          </p>
        </div>
      </div>
    </div>
  );
};

const ChatWidget = ({ currentRecipe }: { currentRecipe: Recipe | null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '0', role: 'model', text: 'Olá! Sou o Guardião do Grimório Culinário. Posso ajudar com a receita ou dar dicas de preparo?', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const context = currentRecipe 
      ? `Receita: ${currentRecipe.title}. Ingredientes: ${currentRecipe.ingredients.map(i => `${i.amount}${i.unit} ${i.name}`).join(', ')}. Passos: ${currentRecipe.instructions.map(i => i.text).join(' ')}` 
      : '';

    const responseText = await sendMessageToAI(userMsg.text, context);
    
    const aiMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 bg-stone-800 dark:bg-stone-700 text-cream p-4 rounded-full shadow-xl hover:bg-terracotta transition-all duration-300 flex items-center gap-2 hover:scale-110"
        aria-label="Chat com IA"
      >
        {isOpen ? <Icons.X /> : <Icons.ChefHat />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[90vw] max-w-[380px] h-[550px] bg-white dark:bg-stone-800 rounded-2xl shadow-2xl border border-stone-200 dark:border-stone-700 z-40 flex flex-col overflow-hidden animate-fade-in-up font-sans transition-colors duration-300"
             style={{ backgroundImage: 'radial-gradient(#e5e7eb 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        >
          <div className="bg-[#fdfbf7] dark:bg-stone-900 p-4 border-b border-stone-200 dark:border-stone-700 flex justify-between items-center shadow-sm">
            <h3 className="font-serif font-bold flex items-center gap-2 text-stone-800 dark:text-stone-100"><Icons.Sparkles /> Guardião IA</h3>
            <button onClick={() => setIsOpen(false)} className="hover:text-terracotta transition text-stone-500 dark:text-stone-400"><Icons.X /></button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fdfbf7]/50 dark:bg-stone-800/50" ref={scrollRef}>
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-[#e6dfd5] text-stone-900 rounded-tr-none' : 'bg-white dark:bg-stone-700 text-stone-800 dark:text-stone-100 rounded-tl-none border border-stone-100 dark:border-stone-600 font-serif'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-stone-700 p-3 rounded-2xl rounded-tl-none border border-stone-100 dark:border-stone-600 flex gap-1 shadow-sm">
                  <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce delay-75" />
                  <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce delay-150" />
                </div>
              </div>
            )}
          </div>

          <div className="p-3 bg-white dark:bg-stone-800 border-t border-stone-100 dark:border-stone-700 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Dúvidas sobre o preparo?"
              className="flex-1 bg-stone-50 dark:bg-stone-700 border border-stone-200 dark:border-stone-600 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-terracotta dark:text-stone-100"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="p-2 bg-terracotta text-white rounded-full hover:bg-red-500 disabled:opacity-50 transition"
            >
              <Icons.Send />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

const RecipeCard: React.FC<{ recipe: Recipe; onClick: () => void }> = ({ recipe, onClick }) => (
  <div 
    onClick={onClick}
    className="group bg-white dark:bg-stone-800 rounded-lg shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer overflow-hidden border border-stone-100 dark:border-stone-700 flex flex-col h-full relative"
  >
    <div className="relative h-56 overflow-hidden">
      <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      <div className="absolute bottom-3 left-3 text-white">
        <span className="bg-terracotta/90 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">{recipe.category}</span>
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col bg-[#fdfbf7] dark:bg-stone-800 transition-colors">
      <h3 className="font-serif text-xl font-bold text-stone-800 dark:text-stone-100 mb-2 leading-tight group-hover:text-terracotta transition-colors">{recipe.title}</h3>
      <p className="text-stone-500 dark:text-stone-400 text-sm line-clamp-2 mb-4 flex-1 font-serif leading-relaxed">{recipe.description}</p>
      <div className="flex items-center gap-4 text-xs text-stone-400 dark:text-stone-500 font-bold uppercase tracking-wider border-t border-stone-200 dark:border-stone-700 pt-4">
        <span className="flex items-center gap-1"><Icons.Clock /> {recipe.totalTime} min</span>
        <span className="flex items-center gap-1"><Icons.Users /> {recipe.servings} p.</span>
        <span className="flex-1 text-right text-terracotta">{recipe.difficulty}</span>
      </div>
    </div>
  </div>
);

// --- DETAILS VIEW ---

const RecipeDetail = ({ 
  recipe, 
  onBack, 
  onToggleFavorite, 
  isFavorite, 
  onAddToCart,
  collections,
  onAddToCollection
}: { 
  recipe: Recipe; 
  onBack: () => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
  onAddToCart: (items: string[]) => void;
  collections: Collection[];
  onAddToCollection: (collectionId: string, recipeId: string) => void;
}) => {
  const [servings, setServings] = useState(recipe.servings);
  const [showConverter, setShowConverter] = useState(false);
  const [converterData, setConverterData] = useState<{val: number, unit: Unit} | undefined>(undefined);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());
  const [showCollections, setShowCollections] = useState(false);
  const [newReview, setNewReview] = useState('');
  
  const factor = servings / recipe.servings;

  const openConverter = (val: number, unit: Unit) => {
    setConverterData({ val, unit });
    setShowConverter(true);
  };

  const toggleIngredient = (idx: number) => {
    const next = new Set(checkedIngredients);
    if (next.has(idx)) next.delete(idx);
    else next.add(idx);
    setCheckedIngredients(next);
  };

  const shareRecipe = () => {
    if (navigator.share) {
      navigator.share({ title: recipe.title, text: recipe.description, url: window.location.href });
    } else {
      alert('Link copiado para a área de transferência!');
    }
  };

  return (
    <div className="animate-fade-in pb-20">
      <UnitConverter 
        isOpen={showConverter} 
        onClose={() => setShowConverter(false)} 
        initialValue={converterData?.val}
        initialUnit={converterData?.unit}
      />

      {/* Book Binding Visual */}
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-stone-300 dark:bg-stone-700 shadow-inner z-10" />

      {/* Toolbar */}
      <div className="sticky top-0 z-30 bg-[#fdfbf7]/95 dark:bg-stone-900/95 backdrop-blur border-b border-stone-200 dark:border-stone-700 px-4 py-3 flex justify-between items-center shadow-sm transition-colors">
        <button onClick={onBack} className="flex items-center gap-2 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white font-medium">
          <Icons.ArrowLeft /> <span className="hidden sm:inline">Voltar</span>
        </button>
        <div className="flex gap-2">
          <button onClick={() => setShowCollections(!showCollections)} className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full text-stone-500 dark:text-stone-400 relative" title="Salvar em Coleção">
            <Icons.Bookmark />
            {showCollections && (
              <div className="absolute top-12 right-0 bg-white dark:bg-stone-800 shadow-xl rounded-lg border border-stone-100 dark:border-stone-700 p-2 w-64 animate-fade-in z-50 text-left">
                <div className="text-xs font-bold text-stone-400 uppercase mb-2 px-2">Salvar em...</div>
                {collections.map(c => (
                  <button 
                    key={c.id} 
                    onClick={() => { onAddToCollection(c.id, recipe.id); setShowCollections(false); }}
                    className="w-full text-left px-2 py-2 hover:bg-stone-50 dark:hover:bg-stone-700 rounded text-sm text-stone-700 dark:text-stone-200 flex justify-between items-center group"
                  >
                    <span>{c.title}</span>
                    {c.recipeIds.includes(recipe.id) && <span className="text-terracotta text-xs font-bold">Salvo</span>}
                  </button>
                ))}
                <div className="border-t border-stone-100 dark:border-stone-700 mt-1 pt-1">
                  <button onClick={() => { 
                    const name = prompt("Nome da nova coleção:"); 
                    if(name) onAddToCollection(name, recipe.id);
                    setShowCollections(false);
                  }} className="w-full text-left px-2 py-2 text-terracotta text-sm font-bold flex items-center gap-1 hover:bg-stone-50 dark:hover:bg-stone-700 rounded">
                    <Icons.Plus /> Nova Coleção
                  </button>
                </div>
              </div>
            )}
          </button>

          <button onClick={onToggleFavorite} className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-transform active:scale-90" title="Favoritar">
            <Icons.Heart filled={isFavorite} />
          </button>
          <button onClick={shareRecipe} className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full text-stone-500 dark:text-stone-400" title="Compartilhar">
            <Icons.Share />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
        {/* Left Page: Intro */}
        <div className="p-6 md:p-12 md:pr-16 md:border-r border-stone-200 dark:border-stone-700 transition-colors">
           <span className="text-terracotta font-bold tracking-widest uppercase text-xs mb-2 block">{recipe.category}</span>
           <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-800 dark:text-stone-100 mb-6 leading-tight">{recipe.title}</h1>
           
           <div className="flex gap-6 text-sm text-stone-500 dark:text-stone-400 font-medium mb-8 border-y border-stone-200 dark:border-stone-700 py-4">
              <span className="flex items-center gap-1"><Icons.Clock /> {recipe.totalTime} min</span>
              <span className="flex items-center gap-1"><Icons.ChefHat /> {recipe.difficulty}</span>
              <span className="flex items-center gap-1"><Icons.Star filled /> 4.8 (120)</span>
           </div>

           <div className="aspect-[4/3] w-full rounded-lg overflow-hidden shadow-md mb-8">
             <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
           </div>

           {recipe.story && (
             <div className="prose prose-stone dark:prose-invert font-serif text-stone-600 dark:text-stone-300 italic leading-relaxed">
               <p>{recipe.story}</p>
             </div>
           )}

           {/* Author Bio Snippet */}
           <div className="mt-12 flex items-center gap-4 p-4 bg-stone-100 dark:bg-stone-800 rounded-lg transition-colors">
              <div className="w-12 h-12 bg-stone-300 dark:bg-stone-600 rounded-full overflow-hidden">
                 <img src="https://i.pravatar.cc/150?img=32" alt="Author" />
              </div>
              <div className="text-sm">
                <p className="font-bold text-stone-800 dark:text-stone-100">Dica da Chef</p>
                <p className="text-stone-600 dark:text-stone-400">"Sempre use ingredientes frescos para o melhor sabor!"</p>
              </div>
           </div>
        </div>

        {/* Right Page: Ingredients & Method */}
        <div className="p-6 md:p-12 md:pl-16 bg-[#fffdf5] dark:bg-[#292524] transition-colors">
           <div className="mb-10">
              <div className="flex justify-between items-end mb-6">
                <h2 className="font-serif text-2xl font-bold text-stone-800 dark:text-stone-100">Ingredientes</h2>
                <div className="flex items-center gap-3 border border-stone-200 dark:border-stone-600 rounded-full px-3 py-1 bg-white dark:bg-stone-800">
                  <button onClick={() => setServings(Math.max(1, servings - 1))} className="text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"><Icons.Minus /></button>
                  <span className="font-bold text-stone-800 dark:text-stone-200 w-8 text-center text-sm">{servings} p.</span>
                  <button onClick={() => setServings(servings + 1)} className="text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"><Icons.Plus /></button>
                </div>
              </div>
              
              <ul className="space-y-4">
                {recipe.ingredients.map((ing, idx) => (
                  <li key={idx} className={`flex items-start gap-3 group transition-opacity ${checkedIngredients.has(idx) ? 'opacity-40' : 'opacity-100'}`}>
                     <button 
                        onClick={() => toggleIngredient(idx)}
                        className={`mt-1 w-5 h-5 border-2 rounded-full flex items-center justify-center transition-colors ${checkedIngredients.has(idx) ? 'bg-sage border-sage' : 'border-stone-300 dark:border-stone-600 group-hover:border-sage'}`}
                     >
                       {checkedIngredients.has(idx) && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                     </button>
                     <div className="flex-1 border-b border-stone-200 dark:border-stone-700 border-dashed pb-2">
                       <span className={`font-serif text-lg ${checkedIngredients.has(idx) ? 'line-through decoration-stone-400 dark:decoration-stone-500' : 'text-stone-800 dark:text-stone-200'}`}>
                          <span className="font-bold">{(ing.amount * factor).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}</span>
                          <span className="text-sm font-sans mx-1 text-stone-500 dark:text-stone-400 uppercase">{ing.unit}</span>
                          {ing.name}
                       </span>
                     </div>
                     <button 
                      onClick={(e) => { e.stopPropagation(); openConverter(ing.amount * factor, ing.unit); }}
                      className="text-stone-300 hover:text-terracotta p-1"
                      title="Converter"
                     >
                       <Icons.Scale />
                     </button>
                  </li>
                ))}
              </ul>
              
              <button 
                 onClick={() => onAddToCart(recipe.ingredients.map(i => `${i.name}`))}
                 className="mt-6 text-sm text-terracotta font-bold hover:underline flex items-center gap-2"
              >
                <Icons.ShoppingBag /> Adicionar tudo à lista de compras
              </button>
           </div>

           <div>
              <h2 className="font-serif text-2xl font-bold text-stone-800 dark:text-stone-100 mb-6">Modo de Preparo</h2>
              <div className="space-y-8 relative">
                 <div className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-stone-100 dark:bg-stone-700" />
                 {recipe.instructions.map((inst) => (
                   <div key={inst.step} className="flex gap-6 relative">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-stone-800 dark:bg-stone-600 text-cream font-bold font-serif flex items-center justify-center z-10 shadow-lg ring-4 ring-[#fffdf5] dark:ring-[#292524]">
                        {inst.step}
                      </div>
                      <p className="text-stone-700 dark:text-stone-300 leading-7 font-serif text-lg pt-0.5">{inst.text}</p>
                   </div>
                 ))}
              </div>
           </div>

           {/* Reviews Section */}
           <div className="mt-16 pt-10 border-t border-stone-200 dark:border-stone-700">
             <h3 className="font-serif text-xl font-bold mb-6 text-stone-800 dark:text-stone-100">Avaliações da Comunidade</h3>
             <div className="space-y-6">
                {[1, 2].map(i => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-700 flex-shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm text-stone-800 dark:text-stone-200">Maria Silva</span>
                        <div className="flex text-yellow-400"><Icons.Star filled /><Icons.Star filled /><Icons.Star filled /><Icons.Star filled /><Icons.Star /></div>
                      </div>
                      <p className="text-sm text-stone-600 dark:text-stone-400">Fiz para o almoço de domingo e todos amaram! Substituí a manteiga por azeite e funcionou super bem.</p>
                    </div>
                  </div>
                ))}
             </div>
             <div className="mt-6 flex gap-3">
               <input 
                 value={newReview} 
                 onChange={e => setNewReview(e.target.value)}
                 className="flex-1 border border-stone-300 dark:border-stone-600 dark:bg-stone-700 dark:text-white rounded p-2 text-sm" 
                 placeholder="Deixe seu comentário..."
               />
               <button className="bg-stone-800 dark:bg-stone-600 text-white px-4 py-2 rounded text-sm font-medium">Enviar</button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- ADMIN PANEL ---

const AdminPanel = ({ onSave }: { onSave: (r: Recipe) => void }) => {
  const [form, setForm] = useState<Recipe>({
    id: Date.now().toString(),
    title: '',
    description: '',
    story: '',
    image: '',
    prepTime: 0,
    totalTime: 0,
    servings: 1,
    difficulty: 'Fácil',
    category: 'Geral',
    ingredients: [],
    instructions: [],
    tags: [],
    createdAt: new Date().toISOString(),
    nutrition: { calories: 0, protein: '0g', carbs: '0g', fat: '0g' }
  });

  const [activeTab, setActiveTab] = useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
     setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNutritionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Basic validation: ensure positive numbers
    const numValue = Math.max(0, parseInt(value) || 0);
    
    setForm(prev => ({
      ...prev,
      nutrition: {
        ...prev.nutrition!,
        // Calories are number, others are strings like "10g" in the model
        [name]: name === 'calories' ? numValue : `${numValue}g`
      }
    }));
  };

  const getNutrientNumber = (val: string | number | undefined) => {
    if (val === undefined) return 0;
    if (typeof val === 'number') return val;
    return parseInt(val.replace('g', '')) || 0;
  };

  const updateIngredient = (index: number, field: keyof Ingredient, value: any) => {
    const newIngredients = [...form.ingredients];
    newIngredients[index] = { ...newIngredients[index], [field]: value };
    setForm({ ...form, ingredients: newIngredients });
  };

  const addIngredient = () => {
    setForm({ ...form, ingredients: [...form.ingredients, { name: '', amount: 1, unit: 'unidade' }] });
  };

  const removeIngredient = (index: number) => {
    setForm({ ...form, ingredients: form.ingredients.filter((_, i) => i !== index) });
  };

  const updateInstruction = (index: number, text: string) => {
    const newInstructions = [...form.instructions];
    newInstructions[index] = { step: index + 1, text };
    setForm({ ...form, instructions: newInstructions });
  };

  const addInstruction = () => {
    setForm({ ...form, instructions: [...form.instructions, { step: form.instructions.length + 1, text: '' }] });
  };

  const removeInstruction = (index: number) => {
    const newInstructions = form.instructions.filter((_, i) => i !== index).map((ins, i) => ({ ...ins, step: i + 1 }));
    setForm({ ...form, instructions: newInstructions });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) { alert('Título é obrigatório'); return; }
    onSave(form);
    alert('Receita salva com sucesso!');
    window.location.hash = '#home';
  };

  const tabs = [
     { name: "Informações Gerais", icon: Icons.Book },
     { name: "Ingredientes", icon: Icons.ShoppingBag },
     { name: "Modo de Preparo", icon: Icons.Activity },
     { name: "Detalhes & Nutrição", icon: Icons.Settings }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 animate-fade-in text-stone-800 dark:text-stone-100">
       <div className="flex justify-between items-center mb-8 border-b border-stone-200 dark:border-stone-700 pb-4">
         <h2 className="font-serif text-3xl font-bold">Novo Capítulo</h2>
         <p className="text-stone-400 italic">Escreva sua obra prima</p>
       </div>

       {/* Tabs Navigation */}
       <div className="flex gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
         {tabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-6 py-3 rounded-t-lg font-bold border-b-2 transition whitespace-nowrap ${activeTab === idx ? 'border-terracotta text-terracotta bg-stone-50 dark:bg-stone-800' : 'border-transparent text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'}`}
            >
               <tab.icon /> {tab.name}
            </button>
         ))}
       </div>

       <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* TAB 0: GENERAL INFO */}
          {activeTab === 0 && (
             <div className="space-y-8 animate-fade-in">
                <div className="bg-[#fffdf5] dark:bg-stone-800 p-8 rounded-lg border border-stone-200 dark:border-stone-700 shadow-sm">
                    <div className="space-y-8">
                        <div>
                            <label className="block text-xs font-bold uppercase text-stone-400 mb-2">Título da Receita</label>
                            <input 
                                type="text" name="title" value={form.title} onChange={handleChange}
                                className="w-full text-4xl font-serif font-bold text-stone-800 dark:text-stone-100 bg-transparent border-b-2 border-stone-200 dark:border-stone-700 focus:border-terracotta outline-none placeholder-stone-300 pb-2 transition-colors"
                                placeholder="Ex: Torta de Maçã da Vovó"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-stone-400 mb-2">Breve Descrição</label>
                            <input 
                                type="text" name="description" value={form.description} onChange={handleChange}
                                className="w-full font-serif text-xl text-stone-600 dark:text-stone-300 bg-transparent border-b border-stone-200 dark:border-stone-700 focus:border-terracotta outline-none pb-2 transition-colors"
                                placeholder="Uma descrição curta e apetitosa..."
                            />
                        </div>
                        
                        <div className="grid grid-cols-1 gap-6 pt-4">
                            <div>
                                <label className="flex items-center gap-2 text-xs font-bold uppercase text-stone-400 mb-2"><Icons.Image /> URL da Imagem de Capa</label>
                                <input type="text" name="image" value={form.image} onChange={handleChange} className="w-full bg-white dark:bg-stone-700 border border-stone-300 dark:border-stone-600 rounded p-3 text-sm dark:text-stone-100 focus:ring-1 focus:ring-terracotta outline-none" placeholder="https://..." />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-stone-400 mb-2">A História (Storytelling)</label>
                                <textarea 
                                    name="story" value={form.story} onChange={handleChange} rows={5}
                                    className="w-full bg-white dark:bg-stone-700 border border-stone-300 dark:border-stone-600 rounded p-4 font-serif italic text-stone-600 dark:text-stone-300 focus:ring-1 focus:ring-terracotta outline-none leading-relaxed"
                                    placeholder="Conte a memória ou inspiração por trás deste prato..."
                                />
                            </div>
                        </div>
                    </div>
                </div>
             </div>
          )}

          {/* TAB 1: INGREDIENTS */}
          {activeTab === 1 && (
              <div className="animate-fade-in bg-white dark:bg-stone-800 p-6 rounded-lg border border-stone-200 dark:border-stone-700 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-serif text-xl font-bold">Ingredientes</h3>
                    <button type="button" onClick={addIngredient} className="text-terracotta text-sm font-bold flex items-center gap-1 hover:bg-stone-50 dark:hover:bg-stone-700 p-2 rounded">
                        <Icons.Plus /> Adicionar
                    </button>
                </div>
                <div className="space-y-4">
                {form.ingredients.map((ing, idx) => (
                    <div key={idx} className="flex gap-2 items-center bg-stone-50 dark:bg-stone-900 p-2 rounded">
                        <input 
                        type="text" placeholder="Nome" value={ing.name} 
                        onChange={e => updateIngredient(idx, 'name', e.target.value)}
                        className="flex-1 border-b border-transparent focus:border-terracotta outline-none bg-transparent p-1 font-serif dark:text-stone-200"
                        />
                        <input 
                        type="number" value={ing.amount} 
                        onChange={e => updateIngredient(idx, 'amount', Number(e.target.value))}
                        className="w-16 border-b border-transparent focus:border-terracotta outline-none bg-transparent p-1 text-center dark:text-stone-200"
                        />
                        <select 
                        value={ing.unit} onChange={e => updateIngredient(idx, 'unit', e.target.value)}
                        className="w-20 bg-transparent border-none text-xs uppercase font-bold text-stone-500 dark:text-stone-400 focus:ring-0"
                        >
                        <option value="unidade">un</option><option value="g">g</option><option value="xícara">xíc</option><option value="c. sopa">c.sopa</option><option value="c. chá">c.chá</option><option value="ml">ml</option><option value="l">l</option>
                        </select>
                        <button type="button" onClick={() => removeIngredient(idx)} className="text-stone-300 hover:text-terracotta p-1"><Icons.Trash /></button>
                    </div>
                ))}
                {form.ingredients.length === 0 && <p className="text-stone-400 text-center italic">A despensa está vazia...</p>}
                </div>
            </div>
          )}

          {/* TAB 2: INSTRUCTIONS */}
          {activeTab === 2 && (
             <div className="animate-fade-in space-y-4">
               <div className="flex justify-between items-center mb-4">
                    <h3 className="font-serif text-xl font-bold">Passo a Passo</h3>
                    <button type="button" onClick={addInstruction} className="text-terracotta text-sm font-bold flex items-center gap-1 hover:bg-stone-50 dark:hover:bg-stone-800 p-2 rounded">
                        <Icons.Plus /> Adicionar Passo
                    </button>
               </div>
               {form.instructions.map((inst, idx) => (
                 <div key={idx} className="flex gap-4 items-start group">
                    <span className="mt-4 text-xs font-bold text-stone-400 w-6 text-right group-hover:text-terracotta transition">{inst.step}.</span>
                    <textarea 
                      value={inst.text} 
                      onChange={e => updateInstruction(idx, e.target.value)}
                      rows={2}
                      className="flex-1 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded p-4 font-serif text-stone-700 dark:text-stone-200 focus:ring-1 focus:ring-terracotta outline-none shadow-sm"
                      placeholder="Descreva este passo com detalhes..."
                    />
                    <button type="button" onClick={() => removeInstruction(idx)} className="mt-4 text-stone-300 hover:text-terracotta"><Icons.Trash /></button>
                 </div>
               ))}
                {form.instructions.length === 0 && <p className="text-stone-400 text-center italic py-8">O ritual ainda não começou...</p>}
             </div>
          )}

          {/* TAB 3: DETAILS */}
          {activeTab === 3 && (
             <div className="animate-fade-in space-y-8">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Categoria</label>
                            <input type="text" name="category" value={form.category} onChange={handleChange} className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded p-2 dark:text-stone-200" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Tags (separadas por vírgula)</label>
                            <input 
                                type="text" 
                                value={form.tags.join(', ')} 
                                onChange={e => setForm({...form, tags: e.target.value.split(',').map(s => s.trim())})}
                                className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded p-2 dark:text-stone-200"
                                placeholder="Ex: Vegano, Rápido, Festa"
                            />
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Tempo Total (min)</label>
                                <input type="number" name="totalTime" value={form.totalTime} onChange={handleChange} className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded p-2 dark:text-stone-200" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Porções</label>
                                <input type="number" name="servings" value={form.servings} onChange={handleChange} className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded p-2 dark:text-stone-200" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Dificuldade</label>
                            <select name="difficulty" value={form.difficulty} onChange={handleChange} className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded p-2 dark:text-stone-200">
                                <option>Fácil</option><option>Médio</option><option>Difícil</option>
                            </select>
                        </div>
                    </div>
                 </div>

                 {/* Nutrition Section */}
                 <div className="bg-stone-50 dark:bg-stone-800/50 p-6 rounded-lg border border-stone-200 dark:border-stone-700">
                    <h3 className="font-serif text-lg font-bold mb-4 text-stone-700 dark:text-stone-300">Informações Nutricionais (por porção)</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                       <div>
                          <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">Calorias (kcal)</label>
                          <input 
                            type="number" 
                            name="calories" 
                            value={getNutrientNumber(form.nutrition?.calories)} 
                            onChange={handleNutritionChange} 
                            min="0"
                            className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-600 rounded p-2 dark:text-stone-200 text-center font-bold" 
                          />
                       </div>
                       <div>
                          <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">Proteínas (g)</label>
                          <input 
                            type="number" 
                            name="protein" 
                            value={getNutrientNumber(form.nutrition?.protein)} 
                            onChange={handleNutritionChange}
                            min="0"
                            className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-600 rounded p-2 dark:text-stone-200 text-center font-bold" 
                          />
                       </div>
                       <div>
                          <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">Carboidratos (g)</label>
                          <input 
                            type="number" 
                            name="carbs" 
                            value={getNutrientNumber(form.nutrition?.carbs)} 
                            onChange={handleNutritionChange} 
                            min="0"
                            className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-600 rounded p-2 dark:text-stone-200 text-center font-bold" 
                          />
                       </div>
                       <div>
                          <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">Gorduras (g)</label>
                          <input 
                            type="number" 
                            name="fat" 
                            value={getNutrientNumber(form.nutrition?.fat)} 
                            onChange={handleNutritionChange} 
                            min="0"
                            className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-600 rounded p-2 dark:text-stone-200 text-center font-bold" 
                          />
                       </div>
                    </div>
                 </div>
             </div>
          )}

          <div className="pt-8 border-t border-stone-200 dark:border-stone-700 flex justify-end">
             <button type="submit" className="bg-stone-800 dark:bg-stone-700 text-white px-8 py-3 rounded text-lg font-bold hover:bg-terracotta transition flex items-center gap-2 shadow-lg">
                <Icons.Save /> Publicar Receita
             </button>
          </div>
       </form>
    </div>
  );
};

// --- PAGES ---

const AboutMe = () => (
  <div className="max-w-2xl mx-auto py-16 px-6 text-center animate-fade-in text-stone-800 dark:text-stone-100">
    <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 ring-4 ring-stone-200 dark:ring-stone-700 shadow-xl">
       <img src="https://i.pravatar.cc/300?img=5" alt="O Autor" className="w-full h-full object-cover" />
    </div>
    <h2 className="font-serif text-3xl font-bold mb-2">Olá, eu sou a Clara!</h2>
    <p className="text-stone-500 dark:text-stone-400 font-serif italic mb-8">Cozinheira, fotógrafa e amante de café.</p>
    <div className="prose prose-stone dark:prose-invert mx-auto text-left leading-relaxed">
      <p>Bem-vindo à minha cozinha digital! Criei o <strong>Grimório Culinário</strong> porque acredito que cozinhar não precisa ser complicado. Minha missão é trazer o charme dos cadernos de receita da vovó para a era moderna, sem perder aquela sensação de aconchego.</p>
      <p>Aqui você vai encontrar receitas que realmente funcionam, testadas exaustivamente até ficarem perfeitas. E se tiver dúvida? Nossa IA (que eu carinhosamente chamo de <em>Guardião</em>) está pronta para te ajudar a qualquer hora.</p>
      <p>Pegue um café, folheie as receitas e sinta-se em casa.</p>
    </div>
    <div className="mt-8 pt-8 border-t border-stone-200 dark:border-stone-700 flex justify-center gap-6 text-terracotta">
       <a href="#" className="hover:text-stone-800 dark:hover:text-stone-200">Instagram</a>
       <a href="#" className="hover:text-stone-800 dark:hover:text-stone-200">YouTube</a>
       <a href="#" className="hover:text-stone-800 dark:hover:text-stone-200">Pinterest</a>
    </div>
  </div>
);

const Home = ({ recipes, onOpenRecipe, history }: { recipes: Recipe[], onOpenRecipe: (r: Recipe) => void, history: string[] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState({ maxTime: 120, difficulty: 'Todas', restrictions: [] as string[] });
  const [pendingFilters, setPendingFilters] = useState(activeFilters);

  // Sync pending with active when opening panel
  useEffect(() => {
    if (showFilters) {
      setPendingFilters(activeFilters);
    }
  }, [showFilters, activeFilters]);

  const categories = ['Todas', ...Array.from(new Set(recipes.map(r => r.category)))];
  const restrictionOptions = ['Sem Glúten', 'Sem Lactose', 'Vegetariano', 'Vegano'];

  const getFilteredRecipes = (currentFilters: typeof activeFilters) => {
    return recipes.filter(r => {
      const matchesSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || r.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCat = activeCategory === 'Todas' || r.category === activeCategory;
      const matchesDiff = currentFilters.difficulty === 'Todas' || r.difficulty === currentFilters.difficulty;
      const matchesTime = r.totalTime <= currentFilters.maxTime;
      const matchesRestrictions = currentFilters.restrictions.length === 0 || currentFilters.restrictions.every(res => r.tags.includes(res));

      return matchesSearch && matchesCat && matchesDiff && matchesTime && matchesRestrictions;
    });
  };

  const filtered = getFilteredRecipes(activeFilters);
  const previewFiltered = getFilteredRecipes(pendingFilters).length;

  const toggleRestriction = (res: string) => {
    if (pendingFilters.restrictions.includes(res)) {
      setPendingFilters({ ...pendingFilters, restrictions: pendingFilters.restrictions.filter(r => r !== res) });
    } else {
      setPendingFilters({ ...pendingFilters, restrictions: [...pendingFilters.restrictions, res] });
    }
  };

  const applyFilters = () => {
    setActiveFilters(pendingFilters);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setSearchTerm(''); 
    const defaultFilters = { maxTime: 120, difficulty: 'Todas', restrictions: [] as string[] };
    setActiveFilters(defaultFilters);
    setPendingFilters(defaultFilters);
    setActiveCategory('Todas');
  };

  const recentRecipes = recipes.filter(r => history.includes(r.id)).reverse().slice(0, 4);
  // Fallback to featured if history is empty
  const featuredRecipes = recentRecipes.length > 0 ? recentRecipes : recipes.slice(0, 4);

  return (
    <div className="p-6 md:p-12 space-y-16 animate-fade-in">
      {/* Hero Section */}
      <section className="text-center space-y-8 py-10 relative">
        <div className="flex justify-center mb-4">
             <div className="w-16 h-1 bg-terracotta rounded-full"></div>
        </div>
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-stone-800 dark:text-stone-100 tracking-tight leading-tight">
          Grimório <span className="text-terracotta italic">Culinário</span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 font-serif italic text-xl max-w-2xl mx-auto">
          "Receitas reais, histórias de amor e um toque de magia para a sua cozinha."
        </p>
        
        <div className="max-w-2xl mx-auto relative z-20 mt-12">
          <div className="flex shadow-2xl rounded-2xl overflow-hidden border-2 border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 transition-colors focus-within:border-terracotta focus-within:ring-4 focus-within:ring-terracotta/10">
            <input 
              type="text" 
              placeholder="Qual feitiço vamos cozinhar hoje?" 
              className="flex-1 pl-6 pr-4 py-5 focus:outline-none bg-transparent font-serif text-lg text-stone-800 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`px-6 border-l border-stone-100 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-700 flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors ${showFilters ? 'bg-stone-100 dark:bg-stone-700 text-terracotta' : 'text-stone-500 dark:text-stone-400'}`}
            >
              <Icons.Filter /> <span className="hidden sm:inline">Filtros</span>
            </button>
            <div className="bg-stone-800 dark:bg-stone-600 w-16 flex items-center justify-center text-white">
              <Icons.Search />
            </div>
          </div>
          
          {/* Expanded Filter Panel */}
          {showFilters && (
            <div className="absolute top-full left-0 right-0 mt-4 bg-white dark:bg-stone-800 p-8 rounded-xl shadow-2xl border border-stone-200 dark:border-stone-700 animate-fade-in text-left z-30 transition-colors">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Column 1: Difficulty */}
                  <div className="bg-stone-50 dark:bg-stone-900/50 p-4 rounded-lg">
                      <label className="text-xs font-bold uppercase text-stone-400 mb-3 block tracking-wider">Dificuldade</label>
                      <div className="flex gap-2 flex-wrap">
                        {['Todas', 'Fácil', 'Médio', 'Difícil'].map(d => (
                           <button 
                             key={d} 
                             onClick={() => setPendingFilters({...pendingFilters, difficulty: d})}
                             className={`px-4 py-2 rounded-lg text-xs font-bold border-2 transition ${pendingFilters.difficulty === d ? 'bg-stone-800 text-white border-stone-800 dark:bg-stone-600 dark:border-stone-600' : 'text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:border-stone-300'}`}
                           >
                             {d}
                           </button>
                        ))}
                      </div>
                   </div>

                   {/* Column 2: Time */}
                   <div className="bg-stone-50 dark:bg-stone-900/50 p-4 rounded-lg">
                      <label className="text-xs font-bold uppercase text-stone-400 mb-3 block tracking-wider">Tempo Máximo: {pendingFilters.maxTime} min</label>
                      <div className="flex items-center gap-4">
                        <input 
                            type="range" min="10" max="180" step="10" 
                            value={pendingFilters.maxTime} 
                            onChange={e => setPendingFilters({...pendingFilters, maxTime: Number(e.target.value)})}
                            className="flex-1 h-2 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-terracotta" 
                        />
                        <span className="font-serif font-bold text-terracotta w-16 text-right">{pendingFilters.maxTime}m</span>
                      </div>
                   </div>

                   {/* Column 3: Restrictions */}
                   <div className="bg-stone-50 dark:bg-stone-900/50 p-4 rounded-lg">
                      <label className="text-xs font-bold uppercase text-stone-400 mb-3 block tracking-wider">Restrições</label>
                      <div className="flex gap-2 flex-wrap">
                         {restrictionOptions.map(r => (
                           <button
                             key={r}
                             onClick={() => toggleRestriction(r)}
                             className={`px-3 py-1.5 rounded-full text-xs font-bold border-2 transition flex items-center gap-1 ${pendingFilters.restrictions.includes(r) ? 'bg-terracotta text-white border-terracotta' : 'text-stone-500 dark:text-stone-400 border-stone-200 dark:border-stone-700 hover:border-stone-400'}`}
                           >
                             {pendingFilters.restrictions.includes(r) && <span className="text-white text-[10px]"><Icons.X /></span>}
                             {r}
                           </button>
                         ))}
                      </div>
                   </div>
               </div>
               
               <div className="mt-8 pt-4 border-t border-stone-100 dark:border-stone-700 flex justify-between items-center">
                  <button onClick={() => setShowFilters(false)} className="text-xs text-stone-500 hover:text-stone-800 font-bold uppercase tracking-wider">
                      Cancelar
                  </button>
                  <button onClick={applyFilters} className="bg-stone-800 dark:bg-stone-600 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-lg hover:bg-terracotta transition flex items-center gap-2">
                      Ver {previewFiltered} receitas
                  </button>
               </div>
            </div>
          )}
        </div>
      </section>

      {/* Featured / History Section */}
      <section className="bg-[#fffdf5] dark:bg-stone-800/50 -mx-6 md:-mx-12 px-6 md:px-12 py-10 border-y border-stone-200/50 dark:border-stone-800 transition-colors">
        <div className="max-w-6xl mx-auto">
            <h2 className="font-serif text-2xl font-bold text-stone-800 dark:text-stone-100 mb-6 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-terracotta text-white shadow-lg"><Icons.Star filled /></span> 
              {recentRecipes.length > 0 ? 'Visto Recentemente' : 'Destaques do Grimório'}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featuredRecipes.map(r => (
                 <div key={r.id} onClick={() => onOpenRecipe(r)} className="cursor-pointer group relative">
                    <div className="aspect-square rounded-xl overflow-hidden mb-3 shadow-md">
                       <img src={r.image} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                       <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    </div>
                    <p className="font-serif font-bold text-stone-800 dark:text-stone-200 leading-tight group-hover:text-terracotta transition-colors">{r.title}</p>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 uppercase font-bold tracking-wider">{r.category}</p>
                 </div>
              ))}
            </div>
        </div>
      </section>

      {/* Categories & Main Grid */}
      <section>
        <div className="flex justify-center gap-3 flex-wrap mb-10">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-lg text-sm font-bold tracking-wide transition font-serif border-2 ${activeCategory === cat ? 'bg-stone-800 dark:bg-stone-100 text-cream dark:text-stone-900 border-stone-800 dark:border-stone-100 shadow-lg transform -translate-y-1' : 'bg-transparent text-stone-500 dark:text-stone-400 border-stone-200 dark:border-stone-700 hover:border-stone-400 hover:text-stone-700 dark:hover:text-stone-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} onClick={() => onOpenRecipe(recipe)} />
          ))}
        </div>
        
        {filtered.length === 0 && (
          <div className="text-center py-24 bg-stone-50 dark:bg-stone-800/30 rounded-lg border-2 border-dashed border-stone-200 dark:border-stone-700">
             <div className="text-6xl mb-4 opacity-50">🍵</div>
             <p className="font-serif text-xl text-stone-500 dark:text-stone-400 mb-2">O caldeirão está vazio para esta busca.</p>
             <p className="text-sm text-stone-400 mb-6">Tente ingredientes diferentes ou remova os filtros.</p>
             <button onClick={clearFilters} className="text-terracotta font-bold uppercase tracking-widest hover:underline">Limpar filtros</button>
          </div>
        )}
      </section>
    </div>
  );
};

const CollectionDetail = ({ 
  collection, 
  recipes, 
  onOpenRecipe, 
  onRemoveFromCollection, 
  onDeleteCollection 
}: { 
  collection: Collection, 
  recipes: Recipe[], 
  onOpenRecipe: (r: Recipe) => void,
  onRemoveFromCollection: (recId: string) => void,
  onDeleteCollection: () => void
}) => {
  const collectionRecipes = recipes.filter(r => collection.recipeIds.includes(r.id));
  
  return (
    <div className="p-6 md:p-12 animate-fade-in text-stone-800 dark:text-stone-100">
       <div className="flex justify-between items-center mb-6">
         <div className="flex items-center gap-2 text-stone-500 dark:text-stone-400">
            <a href="#collections" className="hover:text-stone-800 dark:hover:text-stone-200 flex items-center gap-1"><Icons.ArrowLeft /> Voltar para Coleções</a>
         </div>
         <button onClick={onDeleteCollection} className="text-red-500 text-sm font-bold flex items-center gap-1 hover:bg-red-50 dark:hover:bg-red-900/30 px-3 py-1 rounded transition">
           <Icons.Trash /> Excluir Coleção
         </button>
       </div>
       <h1 className="font-serif text-4xl font-bold mb-2">{collection.title}</h1>
       <p className="text-stone-500 dark:text-stone-400 font-serif italic mb-8">{collectionRecipes.length} receitas salvas</p>
       
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {collectionRecipes.map(recipe => (
            <div key={recipe.id} className="relative group">
              <RecipeCard recipe={recipe} onClick={() => onOpenRecipe(recipe)} />
              <button 
                onClick={(e) => { e.stopPropagation(); onRemoveFromCollection(recipe.id); }}
                className="absolute top-2 right-2 p-2 bg-white/90 dark:bg-stone-800/90 text-stone-400 hover:text-red-500 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10"
                title="Remover da coleção"
              >
                <Icons.X />
              </button>
            </div>
          ))}
          {collectionRecipes.length === 0 && (
             <div className="col-span-full py-12 text-center border-2 border-dashed border-stone-200 dark:border-stone-700 rounded-lg">
                <p className="text-stone-400 font-bold uppercase tracking-widest">Nenhuma receita nesta coleção ainda</p>
             </div>
          )}
        </div>
    </div>
  );
}

// --- APP ROOT ---

export default function App() {
  const [view, setView] = useState<'home' | 'recipe' | 'favorites' | 'about' | 'collections' | 'admin' | 'collection-detail'>('home');
  const [recipes, setRecipes] = useState<Recipe[]>(MOCK_RECIPES);
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);
  const [activeCollection, setActiveCollection] = useState<Collection | null>(null);
  
  // Persisted States (simulated)
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  
  // Lifted Home State
  const [homeSearchTerm, setHomeSearchTerm] = useState('');
  
  // Initialize Collections from LocalStorage or Mock
  const [collections, setCollections] = useState<Collection[]>(() => {
     if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('collections');
        if (saved) return JSON.parse(saved);
     }
     return [
       { id: '1', title: 'Almoço de Domingo', recipeIds: ['1'] },
       { id: '2', title: 'Jantar Rápido', recipeIds: ['3'] }
     ];
  });
  
  const [shoppingList, setShoppingList] = useState<string[]>([]);
  const [showShoppingList, setShowShoppingList] = useState(false);

  // Scroll Restoration Logic
  const scrollPositions = useRef<Record<string, number>>({});
  
  // Refs to avoid infinite loops in useEffect
  const recipesRef = useRef(recipes);
  const collectionsRef = useRef(collections);
  const viewRef = useRef(view);

  // Update refs on change
  useEffect(() => { recipesRef.current = recipes; }, [recipes]);
  useEffect(() => { collectionsRef.current = collections; }, [collections]);
  useEffect(() => { viewRef.current = view; }, [view]);

  useLayoutEffect(() => {
     // Restore scroll when view changes
     const savedPosition = scrollPositions.current[view];
     if (savedPosition) {
        window.scrollTo(0, savedPosition);
     } else {
        window.scrollTo(0, 0);
     }
  }, [view, activeRecipe, activeCollection]);

  // Hook to save scroll before unmounting/changing view
  const saveScroll = () => {
     scrollPositions.current[viewRef.current] = window.scrollY;
  };

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('theme') === 'dark' ||
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  // Apply Dark Mode Class
  useEffect(() => {
    if (darkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Persist Collections on change
  useEffect(() => {
    localStorage.setItem('collections', JSON.stringify(collections));
  }, [collections]);

  // Hash router
  useEffect(() => {
    const handleHashChange = () => {
      saveScroll(); // Save current scroll before switching

      const hash = window.location.hash;
      const currentRecipes = recipesRef.current;
      const currentCollections = collectionsRef.current;

      if (hash.startsWith('#recipe/')) {
        const id = hash.split('/')[1];
        const r = currentRecipes.find(rc => rc.id === id);
        if (r) {
          setActiveRecipe(r);
          setView('recipe');
          // Update History
          setHistory(prev => {
             const clean = prev.filter(x => x !== id);
             return [...clean, id];
          });
        }
      } else if (hash.startsWith('#collection/')) {
        const id = hash.split('/')[1];
        const c = currentCollections.find(col => col.id === id);
        if(c) {
          setActiveCollection(c);
          setView('collection-detail');
        } else {
          // Fallback if collection deleted or invalid
          window.location.hash = '#collections';
        }
      } else if (hash === '#favorites') {
        setView('favorites');
      } else if (hash === '#collections') {
        setView('collections');
      } else if (hash === '#about') {
        setView('about');
      } else if (hash === '#admin') {
        setView('admin');
      } else {
        setView('home');
        setActiveRecipe(null);
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    // Trigger once on load if hash exists, otherwise default to home
    if (!window.location.hash) window.location.hash = '#home';
    else handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []); // Empty dependency array to avoid infinite loop!

  const toggleFavorite = (id: string) => {
    if (favorites.includes(id)) setFavorites(favorites.filter(f => f !== id));
    else setFavorites([...favorites, id]);
  };

  const addToCollection = (collectionIdOrName: string, recipeId: string) => {
     const existing = collections.find(c => c.id === collectionIdOrName);
     if (existing) {
        if(existing.recipeIds.includes(recipeId)) return;
        setCollections(collections.map(c => c.id === collectionIdOrName ? {...c, recipeIds: [...c.recipeIds, recipeId]} : c));
     } else {
        // Create new
        const newCol: Collection = { id: Date.now().toString(), title: collectionIdOrName, recipeIds: [recipeId] };
        setCollections([...collections, newCol]);
     }
  };

  const deleteCollection = (id: string) => {
    if(window.confirm("Tem certeza que deseja excluir esta coleção?")) {
      setCollections(collections.filter(c => c.id !== id));
      if (activeCollection?.id === id) {
         window.location.hash = '#collections';
      }
    }
  };

  const removeRecipeFromCollection = (collectionId: string, recipeId: string) => {
    setCollections(collections.map(c => {
       if (c.id === collectionId) {
         return { ...c, recipeIds: c.recipeIds.filter(id => id !== recipeId) };
       }
       return c;
    }));
  };

  const handleAddRecipe = (newRecipe: Recipe) => {
    setRecipes([newRecipe, ...recipes]);
  };

  return (
    // Outer Book Table Environment
    <div className="min-h-screen bg-stone-200 dark:bg-stone-950 p-0 md:p-8 font-sans selection:bg-terracotta selection:text-white transition-colors duration-300">
      
      {/* The Physical Book Container */}
      <div className="max-w-6xl mx-auto bg-[#fdfbf7] dark:bg-stone-900 min-h-[90vh] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)] rounded-none md:rounded-lg overflow-hidden relative flex flex-col transition-colors duration-300">
        
        {/* Navbar "Header" */}
        <nav className="sticky top-0 z-40 bg-[#fdfbf7] dark:bg-stone-900 border-b border-stone-200 dark:border-stone-700 px-6 py-4 flex justify-between items-center shadow-sm transition-colors duration-300">
          <a href="#home" className="font-serif font-bold text-2xl tracking-tighter text-stone-800 dark:text-stone-100 flex items-center gap-2">
            <Icons.Book /> Grimório Culinário
          </a>
          <div className="flex gap-4 md:gap-8 text-sm font-bold text-stone-500 dark:text-stone-400 uppercase tracking-widest items-center">
            <a href="#home" className={`hover:text-terracotta transition ${view === 'home' ? 'text-stone-900 dark:text-stone-100' : ''}`}>Início</a>
            <a href="#collections" className={`hidden sm:block hover:text-terracotta transition ${view === 'collections' ? 'text-stone-900 dark:text-stone-100' : ''}`}>Coleções</a>
            <a href="#favorites" className={`hover:text-terracotta transition ${view === 'favorites' ? 'text-stone-900 dark:text-stone-100' : ''}`}>Favoritos</a>
            <a href="#about" className={`hidden md:block hover:text-terracotta transition ${view === 'about' ? 'text-stone-900 dark:text-stone-100' : ''}`}>Sobre</a>
            <a href="#admin" className={`hidden md:block hover:text-terracotta transition ${view === 'admin' ? 'text-stone-900 dark:text-stone-100' : ''}`} title="Painel do Autor">Admin</a>
            <button onClick={() => setShowShoppingList(true)} className="hover:text-terracotta transition flex items-center gap-1">
               <Icons.ShoppingBag /> <span className="hidden sm:inline">Lista ({shoppingList.length})</span>
            </button>
            <button 
              onClick={() => setDarkMode(!darkMode)} 
              className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 transition-colors"
              title="Alternar Tema"
            >
              {darkMode ? <Icons.Sun /> : <Icons.Moon />}
            </button>
          </div>
        </nav>

        {/* Main Content Pages */}
        <main className="flex-1 relative">
          {view === 'home' && (
            <Home 
                recipes={recipes} 
                onOpenRecipe={r => window.location.hash = `#recipe/${r.id}`} 
                history={history} 
            />
          )}
          
          {view === 'recipe' && activeRecipe && (
            <RecipeDetail 
              recipe={activeRecipe} 
              onBack={() => {
                 // Explicitly go to home list, saving history state
                 window.location.hash = '#home';
              }}
              isFavorite={favorites.includes(activeRecipe.id)}
              onToggleFavorite={() => toggleFavorite(activeRecipe.id)}
              onAddToCart={(items) => { setShoppingList([...shoppingList, ...items]); setShowShoppingList(true); }}
              collections={collections}
              onAddToCollection={addToCollection}
            />
          )}

          {view === 'about' && <AboutMe />}

          {view === 'admin' && <AdminPanel onSave={handleAddRecipe} />}

          {view === 'collection-detail' && activeCollection && (
             <CollectionDetail 
               collection={activeCollection} 
               recipes={recipes} 
               onOpenRecipe={r => window.location.hash = `#recipe/${r.id}`}
               onRemoveFromCollection={(recId) => removeRecipeFromCollection(activeCollection.id, recId)}
               onDeleteCollection={() => deleteCollection(activeCollection.id)}
             />
          )}

          {view === 'collections' && (
            <div className="p-12 max-w-5xl mx-auto animate-fade-in">
               <h2 className="font-serif text-3xl font-bold mb-8 text-stone-800 dark:text-stone-100">Minhas Coleções</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                 {collections.map(c => (
                    <div key={c.id} className="group relative bg-white dark:bg-stone-800 p-6 rounded-lg border border-stone-200 dark:border-stone-700 shadow-sm hover:shadow-md transition">
                       <div onClick={() => window.location.hash = `#collection/${c.id}`} className="cursor-pointer">
                          <h3 className="font-serif text-xl font-bold mb-2 text-stone-800 dark:text-stone-100 pr-8">{c.title}</h3>
                          <p className="text-sm text-stone-500 dark:text-stone-400 mb-4">{c.recipeIds.length} receitas</p>
                          <div className="flex -space-x-2 overflow-hidden mb-4 pl-2 h-10">
                              {c.recipeIds.slice(0, 3).map(rid => {
                                const r = recipes.find(x => x.id === rid);
                                return r ? <img key={rid} src={r.image} className="w-10 h-10 rounded-full border-2 border-white dark:border-stone-800 object-cover" /> : null;
                              })}
                              {c.recipeIds.length === 0 && <div className="w-10 h-10 rounded-full bg-stone-100 dark:bg-stone-700 flex items-center justify-center text-stone-400"><Icons.Book /></div>}
                          </div>
                          <span className="text-terracotta text-sm font-bold uppercase tracking-wider">Ver Coleção</span>
                       </div>
                       <button 
                         onClick={(e) => { e.stopPropagation(); deleteCollection(c.id); }}
                         className="absolute top-4 right-4 text-stone-300 hover:text-red-500 transition"
                         title="Excluir Coleção"
                       >
                         <Icons.Trash />
                       </button>
                    </div>
                 ))}
                 <button onClick={() => {
                    const name = prompt("Nome da Coleção:");
                    if(name) setCollections([...collections, { id: Date.now().toString(), title: name, recipeIds: [] }]);
                 }} className="border-2 border-dashed border-stone-300 dark:border-stone-700 rounded-lg flex flex-col items-center justify-center p-6 text-stone-400 dark:text-stone-500 hover:text-stone-600 dark:hover:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500 transition cursor-pointer h-full min-h-[180px]">
                    <Icons.Plus />
                    <span className="font-bold mt-2">Nova Coleção</span>
                 </button>
               </div>
            </div>
          )}

          {view === 'favorites' && (
            <div className="p-12 max-w-5xl mx-auto">
              <h2 className="font-serif text-3xl font-bold mb-8 text-stone-800 dark:text-stone-100 border-b-2 border-terracotta inline-block pb-2">Meus Favoritos</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {recipes.filter(r => favorites.includes(r.id)).map(r => (
                  <RecipeCard key={r.id} recipe={r} onClick={() => window.location.hash = `#recipe/${r.id}`} />
                ))}
                {favorites.length === 0 && <p className="text-stone-500 dark:text-stone-400 font-serif text-lg col-span-full py-12 text-center">Sua lista de favoritos está vazia. Explore o livro!</p>}
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-[#f8f5f0] dark:bg-stone-800 border-t border-stone-200 dark:border-stone-700 py-12 text-center mt-auto transition-colors">
          <p className="font-serif text-stone-400 italic mb-2">Cozinhando histórias desde 2024</p>
          <div className="w-8 h-1 bg-terracotta mx-auto rounded-full" />
        </footer>
      </div>

      {/* Shopping List Drawer (Paper Note Style) */}
      {showShoppingList && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm transition-opacity" onClick={() => setShowShoppingList(false)} />
          <div className="w-full max-w-md h-full bg-[#fffdf5] dark:bg-stone-900 shadow-2xl relative flex flex-col transform transition-transform animate-fade-in-right" 
               style={{ backgroundImage: darkMode ? 'none' : 'radial-gradient(#e5e7eb 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            <div className="bg-terracotta h-2 w-full" />
            <div className="p-8 flex-1 overflow-y-auto">
               <div className="flex justify-between items-center mb-8 border-b-2 border-stone-800 dark:border-stone-100 pb-4">
                  <h2 className="font-serif text-3xl font-bold text-stone-800 dark:text-stone-100">Lista de Compras</h2>
                  <button onClick={() => setShowShoppingList(false)} className="dark:text-stone-100"><Icons.X /></button>
               </div>
               
               {shoppingList.length === 0 ? (
                 <div className="text-center py-12 opacity-50 dark:text-stone-300">
                    <Icons.ShoppingBag />
                    <p className="font-serif mt-4">Sua lista está vazia.</p>
                 </div>
               ) : (
                 <ul className="space-y-0">
                   {shoppingList.map((item, i) => (
                     <li key={i} className="flex items-start gap-4 py-3 border-b border-stone-200 dark:border-stone-700 group">
                       <input type="checkbox" className="mt-1.5 w-5 h-5 accent-terracotta cursor-pointer" />
                       <span className="font-serif text-lg text-stone-800 dark:text-stone-200 leading-relaxed group-hover:text-terracotta transition-colors">{item}</span>
                       <button 
                         onClick={() => setShoppingList(shoppingList.filter((_, idx) => idx !== i))}
                         className="ml-auto text-stone-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                       >
                         <Icons.X />
                       </button>
                     </li>
                   ))}
                 </ul>
               )}
            </div>
            <div className="p-6 bg-[#f8f5f0] dark:bg-stone-800 border-t border-stone-200 dark:border-stone-700 transition-colors">
               <button onClick={() => setShoppingList([])} className="w-full py-3 border-2 border-stone-800 dark:border-stone-100 font-bold uppercase tracking-widest hover:bg-stone-800 dark:hover:bg-stone-100 hover:text-white dark:hover:text-stone-900 dark:text-stone-100 transition">
                  Limpar Lista
               </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Chat Widget */}
      <ChatWidget currentRecipe={view === 'recipe' ? activeRecipe : null} />

    </div>
  );
}
