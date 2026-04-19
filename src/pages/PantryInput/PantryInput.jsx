import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import db from '../../services/db';

const STAPLES = [
  { name: 'Salt', icon: 'grain' },
  { name: 'Olive Oil', icon: 'water_drop' },
  { name: 'Flour', icon: 'local_pizza' },
  { name: 'Eggs', icon: 'egg' },
  { name: 'Garlic', icon: 'spa' }
];

const PantryInput = () => {
  const navigate = useNavigate();
  const [arsenal, setArsenal] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Load pantry from Supabase on mount
  useEffect(() => {
    const fetchPantry = async () => {
      const data = await db.getPantry();
      setArsenal(data);
    };
    fetchPantry();
  }, []);

  // Sync with Supabase on change (debounced or on every change)
  useEffect(() => {
    // Avoid saving empty list on first render before load
    if (arsenal.length > 0) {
      db.savePantry(arsenal);
    }
  }, [arsenal]);

  // Update title for SEO/UX
  useEffect(() => {
    document.title = 'Stock the Pantry | Pantry Diner';
  }, []);

  const handleAdd = (e) => {
    e?.preventDefault();
    if (inputValue.trim() && !arsenal.includes(inputValue.trim())) {
      setArsenal([...arsenal, inputValue.trim()]);
      setInputValue('');
    }
  };

  const handleRemove = (name) => {
    setArsenal(arsenal.filter(item => item !== name));
  };

  const toggleStaple = (name) => {
    if (arsenal.includes(name)) {
      handleRemove(name);
    } else {
      setArsenal([...arsenal, name]);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-12 fade-in">
        {/* Header Section */}
        <section className="text-center space-y-2">
          <h2 className="font-headline text-4xl sm:text-5xl font-bold tracking-tight text-on-surface text-glow-primary uppercase">
            STOCK THE <span className="text-primary">PANTRY</span>
          </h2>
          <p className="font-body text-on-surface-variant text-sm uppercase tracking-wider font-semibold">
            What are we working with today?
          </p>
        </section>

        {/* Input Section */}
        <section>
          <form 
            onSubmit={handleAdd}
            className="bg-surface-container-high rounded-xl p-1 shadow-[0_4px_30px_rgba(255,255,255,0.03)] border border-outline-variant/20"
          >
            <div className="flex items-center px-4 py-2 bg-surface-container-highest rounded-[14px]">
              <span className="material-symbols-outlined text-on-surface-variant mr-3">search</span>
              <input 
                className="w-full bg-transparent border-none text-on-surface placeholder:text-on-surface-variant font-body focus:ring-0 text-lg" 
                placeholder="Add Ingredient (e.g. Garlic, Tofu...)" 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button 
                type="submit"
                className="bg-secondary text-on-secondary rounded-full w-10 h-10 flex items-center justify-center ml-2 hover:bg-secondary-dim transition-colors shadow-[0_0_15px_rgba(38,254,220,0.4)]"
                aria-label="Add ingredient"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          </form>
        </section>

        {/* Active Ingredients Cloud */}
        <section className="space-y-4">
          <h3 className="font-headline text-sm text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-tertiary">science</span>
            Current Arsenal
          </h3>
          <div className="flex flex-wrap gap-3">
            {arsenal.map((ingredient) => (
              <div 
                key={ingredient}
                className="flex items-center gap-2 bg-surface-container-low border border-primary/30 rounded-full pl-4 pr-2 py-2 shadow-[0_2px_10px_rgba(255,137,171,0.1)] group hover:border-primary/60 transition-all"
              >
                <span className="font-body text-sm font-semibold text-on-surface">{ingredient}</span>
                <button 
                  onClick={() => handleRemove(ingredient)}
                  className="w-6 h-6 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error/20 transition-colors"
                  aria-label={`Remove ${ingredient}`}
                >
                  <span className="material-symbols-outlined text-[14px]">close</span>
                </button>
              </div>
            ))}
            {arsenal.length === 0 && (
              <p className="text-on-surface-variant text-sm italic">Empty arsenal... start stocking!</p>
            )}
          </div>
        </section>

        {/* Quick Add Staples */}
        <section className="bg-surface-container relative rounded-xl p-6 border border-outline-variant/10 overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
          <h3 className="font-headline text-sm text-on-surface-variant uppercase tracking-widest mb-6 flex items-center gap-2 relative z-10">
            <span className="material-symbols-outlined text-[18px] text-secondary">bolt</span>
            Quick Add Staples
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative z-10">
            {STAPLES.map((staple) => (
              <button 
                key={staple.name}
                onClick={() => toggleStaple(staple.name)}
                className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg transition-colors border ${
                  arsenal.includes(staple.name) 
                    ? 'bg-secondary/10 border-secondary/50 text-secondary' 
                    : 'bg-surface-container-high border-transparent hover:border-secondary/30 text-on-surface-variant'
                } group`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  arsenal.includes(staple.name) ? 'bg-secondary/20 text-secondary' : 'bg-surface-variant group-hover:bg-secondary/10 group-hover:text-secondary'
                }`}>
                  <span className="material-symbols-outlined text-[20px]">{staple.icon}</span>
                </div>
                <span className={`font-body text-xs font-medium transition-colors ${
                  arsenal.includes(staple.name) ? 'text-secondary' : 'group-hover:text-on-surface'
                }`}>
                  {staple.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Primary Action */}
        <section className="pt-8 flex justify-center">
          <button 
            onClick={() => navigate('/spin', { state: { arsenal } })}
            className="relative group w-full sm:w-auto"
            aria-label="Enter the Diner"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-container blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
            <div className="relative px-12 py-5 bg-surface-container-lowest border-4 border-primary rounded-xl flex items-center justify-center gap-3 transition-transform active:scale-95 duration-150">
              <span className="font-headline text-2xl font-bold tracking-tight text-primary uppercase text-glow-primary">
                Enter the Diner
              </span>
              <span className="material-symbols-outlined text-primary text-[28px]">arrow_forward_ios</span>
            </div>
          </button>
        </section>
      </div>
    </Layout>
  );
};

export default PantryInput;
