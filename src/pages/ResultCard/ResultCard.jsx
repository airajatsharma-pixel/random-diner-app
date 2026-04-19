import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Star, RefreshCw, ArrowRight, FlaskConical } from 'lucide-react';
import Layout from '../../components/Layout';
import db from '../../services/db';
import './ResultCard.css';

// Importing the generated image
import dishImage from '../../assets/dish_result.png';

const ResultCard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const results = location.state?.results || { protein: 'Salmon', veggie: 'Broccoli', wildcard: 'Peanut Butter' };

  useEffect(() => {
    document.title = `${generateDishName(results)} | Pantry Diner`;
  }, [results]);

  function generateDishName(res) {
    if (res.protein === 'Salmon' && res.wildcard === 'Peanut Butter') {
      return 'Spicy PB & Kimchi Ramen'; // Match wireframe for demo
    }
    return `${res.protein} & ${res.veggie} with ${res.wildcard} Infusion`;
  }

  return (
    <Layout>
      <div className="result-container">
        <article className="result-card">
          {/* Top Section / Image */}
          <div className="result-image-container">
            <img 
              src={dishImage} 
              alt={generateDishName(results)} 
              className="result-image" 
            />
            <div className="weirdness-badge">
              <FlaskConical size={14} />
              <span>WEIRDNESS: 8/10</span>
            </div>
          </div>

          {/* Body Section */}
          <div className="result-content">
            <div className="result-meta">
              <div className="stars">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} />
                <Star size={16} />
              </div>
              <span className="difficulty-badge">Medium</span>
            </div>

            <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface">
              {generateDishName(results)}
            </h2>

            <div className="tag-cloud">
              <span className="tag">FUSION</span>
              <span className="tag">SPICY</span>
              <span className="tag">QUICK</span>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="result-actions">
            <button 
              onClick={() => navigate('/spin')} 
              className="btn-secondary-outline"
              aria-label="Spin Again"
            >
              <RefreshCw size={18} />
              <span>Spin Again</span>
            </button>

            <button 
              onClick={async () => {
                await db.saveRecipe({
                  name: generateDishName(results),
                  rating: 4,
                  tags: ['FUSION', 'SPICY'],
                  weirdness: 8,
                  image: dishImage
                });
                navigate('/recipe/1');
              }} 
              className="btn-primary-glow group"
              aria-label="View Recipe"
            >
              <div className="glow-bg group-hover:opacity-100"></div>
              <div className="btn-content">
                <span>View Recipe</span>
                <ArrowRight size={18} />
              </div>
            </button>
          </div>
        </article>
      </div>
    </Layout>
  );
};

export default ResultCard;
