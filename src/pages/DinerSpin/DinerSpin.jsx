import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Dice5, Zap, Shield, HelpCircle, Flame } from 'lucide-react';
import Layout from '../../components/Layout';
import './DinerSpin.css';

const PROTEINS = ['Salmon', 'Chicken', 'Tofu', 'Eggs', 'Chickpeas', 'Beef', 'Pork', 'Lentils'];
const VEGGIES = ['Broccoli', 'Spinach', 'Kale', 'Carrots', 'Kimchi', 'Cauliflower', 'Peas', 'Zucchini'];
const WILDCARDS = ['Peanut Butter', 'Hot Sauce', 'Chocolate', 'Anchovies', 'Seaweed', 'Miso', 'Honey', 'Kimchi'];

const DinerSpin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const arsenal = location.state?.arsenal || ['Eggs', 'Kimchi', 'Peanut Butter'];

  const [chaosLevel, setChaosLevel] = useState(50);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [results, setResults] = useState({ protein: '', veggie: '', wildcard: '' });

  // Reel lists (duplicated for infinite effect)
  const proteinReel = [...PROTEINS, ...PROTEINS, ...PROTEINS];
  const veggieReel = [...VEGGIES, ...VEGGIES, ...VEGGIES];
  const wildcardReel = [...WILDCARDS, ...WILDCARDS, ...WILDCARDS];

  useEffect(() => {
    document.title = 'Recipe Roulette | Pantry Diner';
  }, []);

  const getChaosTag = () => {
    if (chaosLevel < 30) return { text: 'SAFE', color: 'text-success-color', icon: <Shield size={16} /> };
    if (chaosLevel < 70) return { text: 'WIERD', color: 'text-warning-color', icon: <HelpCircle size={16} /> };
    return { text: 'EXPERIMENTAL', color: 'text-primary', icon: <Flame size={16} /> };
  };

  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setHasSpun(false);

    // Logic to select ingredients
    // Mix in random mystery ingredients based on chaos level
    setTimeout(() => {
      const pIndex = Math.floor(Math.random() * PROTEINS.length);
      const vIndex = Math.floor(Math.random() * VEGGIES.length);
      const wIndex = Math.floor(Math.random() * WILDCARDS.length);

      setResults({
        protein: PROTEINS[pIndex],
        veggie: VEGGIES[vIndex],
        wildcard: WILDCARDS[wIndex]
      });
      
      setIsSpinning(false);
      setHasSpun(true);
    }, 3000);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-12 fade-in">
        {/* Header Section */}
        <section className="text-center space-y-2">
          <h2 className="font-headline text-4xl sm:text-6xl font-bold tracking-tight text-on-surface text-glow-primary uppercase">
            RECIPE ROULETTE
          </h2>
          <p className="font-body text-on-surface-variant text-lg">
            Pull the lever to generate your next culinary experiment.
          </p>
        </section>

        {/* Slot Machine Container */}
        <section className="roulette-container">
          <div className="winning-line"></div>
          
          <div className="grid grid-cols-3 gap-0 relative">
            {/* Protein Reel */}
            <div className="border-r border-outline-variant/10 px-4 flex flex-col items-center">
              <span className="font-label text-xs uppercase tracking-widest text-primary mb-2">Protein</span>
              <div className="h-[200px] overflow-hidden relative w-full">
                <div 
                  className="reel-column" 
                  style={{ 
                    transform: isSpinning ? 'translateY(-1500px)' : (hasSpun ? 'translateY(0)' : 'translateY(-300px)'),
                    transition: isSpinning ? 'none' : 'transform 2s cubic-bezier(0.45, 0.05, 0.55, 0.95)'
                  }}
                >
                  {(hasSpun ? [results.protein] : PROTEINS).map((item, idx) => (
                    <div key={idx} className={`reel-item ${hasSpun && item === results.protein ? 'active' : ''}`}>
                      <span className="material-symbols-outlined text-4xl mb-2">restaurant</span>
                      <p className="font-headline font-bold uppercase">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Veggie Reel */}
            <div className="border-r border-outline-variant/10 px-4 flex flex-col items-center">
              <span className="font-label text-xs uppercase tracking-widest text-secondary mb-2">Veggie</span>
              <div className="h-[200px] overflow-hidden relative w-full">
                <div 
                  className="reel-column"
                  style={{ 
                    transform: isSpinning ? 'translateY(-1500px)' : (hasSpun ? 'translateY(0)' : 'translateY(-300px)'),
                    transition: isSpinning ? 'none' : 'transform 2.5s cubic-bezier(0.45, 0.05, 0.55, 0.95)'
                  }}
                >
                  {(hasSpun ? [results.veggie] : VEGGIES).map((item, idx) => (
                    <div key={idx} className={`reel-item ${hasSpun && item === results.veggie ? 'active' : ''}`}>
                      <span className="material-symbols-outlined text-4xl mb-2">eco</span>
                      <p className="font-headline font-bold uppercase">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Wildcard Reel */}
            <div className="px-4 flex flex-col items-center">
              <span className="font-label text-xs uppercase tracking-widest text-tertiary mb-2">Wildcard</span>
              <div className="h-[200px] overflow-hidden relative w-full">
                <div 
                  className="reel-column"
                  style={{ 
                    transform: isSpinning ? 'translateY(-1500px)' : (hasSpun ? 'translateY(0)' : 'translateY(-300px)'),
                    transition: isSpinning ? 'none' : 'transform 3s cubic-bezier(0.45, 0.05, 0.55, 0.95)'
                  }}
                >
                  {(hasSpun ? [results.wildcard] : WILDCARDS).map((item, idx) => (
                    <div key={idx} className={`reel-item ${hasSpun && item === results.wildcard ? 'active' : ''}`}>
                      <span className="material-symbols-outlined text-4xl mb-2">auto_fix_high</span>
                      <p className="font-headline font-bold uppercase">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Spin Button */}
        <section className="flex flex-col items-center gap-6">
          <button 
            onClick={handleSpin}
            disabled={isSpinning}
            className={`relative w-32 h-32 rounded-full flex flex-col items-center justify-center gap-2 transition-transform active:scale-90 ${isSpinning ? 'bg-surface-variant cursor-not-allowed' : 'bg-primary cursor-pointer hover:shadow-[0_0_30px_rgba(255,137,171,0.6)]'} ${isSpinning ? 'spin-active' : ''}`}
            aria-label="Spin the Roulette"
          >
            <span className="font-headline text-lg font-bold text-on-surface uppercase tracking-tight">
              {isSpinning ? 'Spinning...' : 'Spin'}
            </span>
            <Dice5 className="text-on-surface" />
          </button>

          {hasSpun && !isSpinning && (
            <button 
              onClick={() => navigate('/result', { state: { results } })}
              className="px-12 py-4 bg-secondary text-on-secondary rounded-xl font-headline font-bold uppercase tracking-widest hover:bg-secondary-dim transition-all box-glow-secondary fade-in"
            >
              View Recipe
            </button>
          )}
        </section>

        {/* Chaos Level Slider */}
        <section className="bg-surface-container-high rounded-3xl p-8 border border-outline-variant/10 space-y-6 shadow-lg">
          <div className="flex justify-between items-center">
            <h3 className="font-headline text-sm uppercase tracking-widest text-on-surface">Chaos Level</h3>
            <div className={`flex items-center gap-2 px-4 py-1 rounded-full bg-surface-variant text-[10px] font-bold tracking-tighter ${getChaosTag().color} border border-current/20`}>
              {getChaosTag().icon}
              {getChaosTag().text}
            </div>
          </div>
          
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={chaosLevel} 
            onChange={(e) => setChaosLevel(parseInt(e.target.value))}
            className="chaos-slider"
          />
          
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
            <span>Safe</span>
            <span>Weird</span>
            <span className="text-primary">Mayhem</span>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default DinerSpin;
