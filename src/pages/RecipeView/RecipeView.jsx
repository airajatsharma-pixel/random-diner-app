import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Check, Share2, ArrowLeft, ShieldCheck, Clock, Flame } from 'lucide-react';
import Layout from '../../components/Layout';
import './RecipeView.css';

// Hero image asset
import heroImage from '../../assets/electric_fire_noodles.png';

const RecipeView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [checkedIngredients, setCheckedIngredients] = useState([]);
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    document.title = 'Electric Fire Noodles | Pantry Diner';
    window.scrollTo(0, 0);
  }, []);

  const ingredients = [
    { id: 1, text: '200g Instant Ramen Noodles' },
    { id: 2, text: '2 tbsp Chili Oil' },
    { id: 3, text: '1 Soft Boiled Egg' },
    { id: 4, text: '2 stalks Scallions (chopped)' },
    { id: 5, text: '1 tbsp Soy Sauce' }
  ];

  const steps = [
    {
      id: 1,
      title: 'Boil the Base',
      description: 'Bring 2 cups of water to a rolling boil. Add the ramen noodles and cook for exactly 3 minutes. Do not overcook.'
    },
    {
      id: 2,
      title: 'The Flavor Matrix',
      description: 'In your serving bowl, vigorously mix the chili oil, soy sauce, and half of the chopped scallions. Create an emulsion.'
    },
    {
      id: 3,
      title: 'Assemble',
      description: 'Transfer the cooked noodles directly into the flavor matrix bowl. Toss aggressively until coated. Top with the soft boiled egg and remaining scallions.'
    }
  ];

  const toggleIngredient = (ingredientId) => {
    setCheckedIngredients(prev => 
      prev.includes(ingredientId) 
        ? prev.filter(id => id !== ingredientId)
        : [...prev, ingredientId]
    );
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Electric Fire Noodles',
          text: 'Check out this amazing mystery dish I generated at Pantry Diner!',
          url: window.location.href
        });
      } catch (err) {
        console.log('Share failed', err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      setIsSharing(true);
      setTimeout(() => setIsSharing(false), 2000);
    }
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto pb-20 fade-in">
        
        {/* Navigation Breadcrumb */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-6 font-label text-xs uppercase tracking-widest"
        >
          <ArrowLeft size={14} />
          Back to Result
        </button>

        {/* Hero Section */}
        <header className="recipe-header">
          <img src={heroImage} alt="Electric Fire Noodles" className="recipe-hero-img" />
          <div className="recipe-hero-overlay">
            <div className="recipe-tags">
              <span className="recipe-tag spicy flex items-center gap-1">
                <Flame size={10} />
                SPICY
              </span>
              <span className="recipe-tag time flex items-center gap-1">
                <Clock size={10} />
                25 MIN
              </span>
            </div>
            <h1 className="font-headline text-4xl sm:text-6xl font-bold text-on-surface uppercase tracking-tight mb-4">
              Electric Fire Noodles
            </h1>
            <p className="font-body text-on-surface-variant text-lg max-w-xl">
              A hyper-fast, flavor-dense street style noodle dish.
            </p>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="recipe-grid">
          
          {/* Sidebar: What You Need */}
          <aside className="recipe-sidebar">
            <div className="sidebar-card">
              <h2 className="font-headline text-xl font-bold text-on-surface mb-6 uppercase tracking-tight">
                What You Need
              </h2>
              <div className="space-y-4">
                {ingredients.map((ing) => (
                  <label 
                    key={ing.id} 
                    className={`ingredient-item ${checkedIngredients.includes(ing.id) ? 'checked' : ''}`}
                  >
                    <input 
                      type="checkbox" 
                      className="hidden" 
                      onChange={() => toggleIngredient(ing.id)}
                    />
                    <div className="ingredient-checkbox">
                      {checkedIngredients.includes(ing.id) && <Check size={14} className="text-on-secondary" />}
                    </div>
                    <span className="ingredient-text font-body text-sm text-on-surface leading-snug">
                      {ing.text}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Area: Step-by-step */}
          <main className="lg:col-span-2 space-y-10">
            <h2 className="font-headline text-3xl font-bold text-on-surface uppercase tracking-tight border-b border-outline-variant/10 pb-4 inline-block">
              Step-by-Step
            </h2>
            
            <ol className="space-y-2">
              {steps.map((step) => (
                <li key={step.id} className="step-card">
                  <div className="step-number">{step.id}</div>
                  <div className="step-content">
                    <h3 className="font-headline text-xl font-bold text-primary">{step.title}</h3>
                    <p className="font-body text-on-surface-variant leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </main>
        </div>

        {/* Primary Action Section */}
        <section className="flex flex-col items-center gap-10 pt-12">
          <button 
            onClick={handleShare}
            className="share-btn"
            aria-label="Share my creation"
          >
            <div className="share-btn-glow"></div>
            <div className="share-btn-content">
              <Share2 size={24} />
              <span>{isSharing ? 'Link Copied!' : 'Share My Creation'}</span>
            </div>
          </button>

          {/* Safety Verification Footer */}
          <footer className="safety-badge">
            <div className="safety-icon">
              <ShieldCheck size={28} />
            </div>
            <div className="space-y-1">
              <h4 className="font-headline text-success-color text-sm font-bold uppercase tracking-widest">
                Safety Verified
              </h4>
              <p className="font-body text-on-surface-variant text-xs leading-none">
                AI analysis confirms these ingredients form a standard, safe edible meal profile.
              </p>
            </div>
          </footer>
        </section>

      </div>
    </Layout>
  );
};

export default RecipeView;
