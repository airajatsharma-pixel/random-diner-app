import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, BookOpen, Star, FlaskConical, Plus } from 'lucide-react';
import Layout from '../../components/Layout';
import db from '../../services/db';
import './Cookbook.css';

const Cookbook = () => {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('ALL');

  useEffect(() => {
    document.title = 'My Cookbook | Pantry Diner';
    const fetchRecipes = async () => {
      const data = await db.getSavedRecipes();
      setRecipes(data);
    };
    fetchRecipes();
  }, []);

  const filters = ['ALL', 'SPICY', 'FUSION', 'VEGGIE', 'EXPERIMENTAL'];

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'ALL' || recipe.tags.includes(activeFilter);
    return matchesSearch && matchesFilter;
  });

  return (
    <Layout>
      <div className="max-w-6xl mx-auto pb-20 fade-in">
        
        {/* Header Section */}
        <header className="cookbook-header">
          <h1 className="font-headline text-5xl font-bold text-on-surface uppercase tracking-tight text-glow-primary mb-2">
            My Successful Weirdness
          </h1>
          <p className="font-body text-on-surface-variant uppercase tracking-widest text-xs font-bold">
            A gallery of your most daring culinary experiments
          </p>
        </header>

        {/* Search & Filters */}
        <section className="search-bar-container">
          <div className="search-input-wrapper">
            <Search className="text-on-surface-variant mr-4" size={20} />
            <input 
              type="text" 
              placeholder="Search recipes or ingredients..." 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 p-1 overflow-x-auto no-scrollbar">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </section>

        {/* Recipe Grid */}
        <section>
          {filteredRecipes.length > 0 ? (
            <div className="recipe-grid">
              {filteredRecipes.map((recipe) => (
                <article 
                  key={recipe.id} 
                  className="recipe-card"
                  onClick={() => navigate(`/recipe/${recipe.id}`)}
                >
                  <div className="card-image-box">
                    <img src={recipe.image} alt={recipe.name} className="card-img" />
                    <div className="card-badge">
                      <FlaskConical size={10} />
                      <span>WEIRDNESS: {recipe.weirdness}/10</span>
                    </div>
                  </div>
                  
                  <div className="card-body">
                    <div className="card-tags">
                      {recipe.tags.map(tag => (
                        <span key={tag} className="tag-mini">{tag}</span>
                      ))}
                    </div>
                    
                    <h3 className="font-headline text-xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">
                      {recipe.name}
                    </h3>
                    
                    <div className="flex justify-between items-center text-on-surface-variant">
                      <div className="flex text-tertiary">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={14} 
                            fill={i < recipe.rating ? "currentColor" : "none"} 
                            strokeWidth={i < recipe.rating ? 0 : 2}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                        {new Date(recipe.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="w-24 h-24 rounded-full bg-surface-container-highest flex items-center justify-center mb-6">
                <BookOpen size={40} className="text-on-surface-variant" />
              </div>
              <h2 className="font-headline text-2xl font-bold text-on-surface">The Cookbook is empty...</h2>
              <p className="font-body text-on-surface-variant max-w-xs mx-auto mb-8">
                You haven't saved any successful weirdness yet. Head to the Diner to start spinning!
              </p>
              <button 
                onClick={() => navigate('/pantry')}
                className="flex items-center gap-2 px-8 py-4 bg-secondary text-on-secondary rounded-2xl font-headline font-bold uppercase tracking-widest hover:bg-secondary-dim transition-all"
              >
                <Plus size={20} />
                Start Spinning
              </button>
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default Cookbook;
