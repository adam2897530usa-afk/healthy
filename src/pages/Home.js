import React from 'react';
import { ChefHat, Users, Star, ArrowDown } from 'lucide-react';
import RecipeSlider from '../components/RecipeSlider';

const HomePage = ({ recipes, onRecipeClick }) => {
  const recommendedRecipes = recipes.filter(recipe => recipe.recommended);
  const lowCalorieRecipes = recipes.filter(recipe => recipe.calorie < 300);
  const highProteinRecipes = recipes.filter(recipe => recipe.tags.includes('단백질'));

  const scrollToRecipes = () => {
    const element = document.getElementById('recommended-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      <main className="main-content">
        <div className="page-container">
          {/* Hero Section */}
          <div className="hero-section">
            <div className="hero-content">
              <h1 className="hero-title">건강한 식단으로</h1>
              <h2 className="hero-subtitle">더 나은 삶을 시작하세요</h2>
              <p className="hero-description">
                영양가 높고 맛있는 20가지 레시피로 건강한 라이프스타일을 만들어보세요. 
                전문가가 선별한 건강 레시피와 팁으로 더 나은 내일을 준비하세요.
              </p>
              <button className="hero-button" onClick={scrollToRecipes}>
                <ArrowDown className="w-5 h-5 mr-2" />
                레시피 둘러보기
              </button>
            </div>
          </div>

          {/* Stats Section */}
          <div className="stats-grid">
            <div className="stat-card fade-in-up">
              <div className="stat-number">{recipes.length}</div>
              <div className="stat-label">전체 레시피</div>
            </div>
            <div className="stat-card fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="stat-number" style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {recommendedRecipes.length}
              </div>
              <div className="stat-label">추천 레시피</div>
            </div>
            <div className="stat-card fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="stat-number" style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {Math.round(recipes.reduce((sum, r) => sum + r.calorie, 0) / recipes.length)}
              </div>
              <div className="stat-label">평균 칼로리</div>
            </div>
            <div className="stat-card fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="stat-number" style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {lowCalorieRecipes.length}
              </div>
              <div className="stat-label">저칼로리 (300kcal 미만)</div>
            </div>
          </div>

          {/* Featured Sections */}
          <div id="recommended-section">
            <RecipeSlider 
              recipes={recommendedRecipes} 
              title="⭐ 추천 레시피" 
              onRecipeClick={onRecipeClick}
            />
          </div>

          <RecipeSlider 
            recipes={lowCalorieRecipes} 
            title="🥗 저칼로리 레시피" 
            onRecipeClick={onRecipeClick}
          />

          <RecipeSlider 
            recipes={highProteinRecipes} 
            title="💪 고단백 레시피" 
            onRecipeClick={onRecipeClick}
          />

          {/* Feature Cards */}
          <div className="features-grid">
            <div className="feature-card fade-in-up">
              <div className="feature-icon">
                <ChefHat className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="feature-title">전문가 레시피</h3>
              <p className="feature-description">
                영양사가 검증한 건강하고 맛있는 레시피를 제공합니다. 
                각 레시피는 영양 균형과 맛을 모두 고려하여 선별되었습니다.
              </p>
            </div>
            <div className="feature-card fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', border: '2px solid rgba(59, 130, 246, 0.2)' }}>
                <Users className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="feature-title">다양한 선택</h3>
              <p className="feature-description">
                다이어트부터 비건까지 다양한 식단 옵션을 제공합니다. 
                개인의 취향과 건강 목표에 맞는 레시피를 찾아보세요.
              </p>
            </div>
            <div className="feature-card fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #fef3c7, #fde68a)', border: '2px solid rgba(245, 158, 11, 0.2)' }}>
                <Star className="w-10 h-10 text-yellow-600" />
              </div>
              <h3 className="feature-title">맞춤 추천</h3>
              <p className="feature-description">
                개인의 건강 목표에 맞는 맞춤형 식단을 추천해드립니다. 
                칼로리와 영양소를 고려한 스마트한 선택을 도와드립니다.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;