import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const RecipeSlider = ({ recipes, title, onRecipeClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSlidesPerView(3);
      } else if (window.innerWidth >= 768) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSlides = Math.ceil(recipes.length / slidesPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  if (recipes.length === 0) {
    return null;
  }

  return (
    <div className="slider-section">
      <h2 className="section-title">{title}</h2>
      <div className="slider-container">
        <div 
          className="slider-track"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`
          }}
        >
          {recipes.map((recipe) => (
            <div key={recipe.id} className="slider-item">
              <div 
                className="recipe-card fade-in-up"
                onClick={() => onRecipeClick(recipe)}
              >
                <div className="recipe-image-container">
                  <img
                    src={recipe.imageUrl}
                    alt={recipe.title}
                    className="recipe-image"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjIyMCIgdmlld0JveD0iMCAwIDMyMCAyMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMjIwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjE2MCIgY3k9IjExMCIgcj0iNDAiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+4Luv6Log7ISg67O065Oc7ZWp64uI64ukPC90ZXh0PjwKPC9zdmc+';
                    }}
                  />
                  {recipe.recommended && (
                    <div className="featured-badge">
                      <Star className="w-3 h-3" />
                      추천
                    </div>
                  )}
                  <div className="calorie-badge">
                    {recipe.calorie} kcal
                  </div>
                </div>
                <div className="recipe-content">
                  <h3 className="recipe-title">{recipe.title}</h3>
                  <p className="recipe-description">{recipe.description}</p>
                  <div className="recipe-tags">
                    {recipe.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="recipe-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {totalSlides > 1 && (
          <>
            <button 
              className="slider-button slider-button-left"
              onClick={prevSlide}
              aria-label="이전 슬라이드"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              className="slider-button slider-button-right"
              onClick={nextSlide}
              aria-label="다음 슬라이드"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>
      
      {totalSlides > 1 && (
        <div className="dots-container">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`슬라이드 ${index + 1}로 이동`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecipeSlider;