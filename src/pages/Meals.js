import React, { useState } from 'react';
import { Search } from 'lucide-react';
import RecipeSlider from '../components/RecipeSlider';

const MealsPage = ({ recipes, onRecipeClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedSort, setSelectedSort] = useState('default');

  // 필터링 및 정렬
  let filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
                         recipe.tags.includes(selectedFilter) ||
                         (selectedFilter === 'recommended' && recipe.recommended);
    return matchesSearch && matchesFilter;
  });

  // 정렬
  if (selectedSort === 'calorie-low') {
    filteredRecipes = filteredRecipes.sort((a, b) => a.calorie - b.calorie);
  } else if (selectedSort === 'calorie-high') {
    filteredRecipes = filteredRecipes.sort((a, b) => b.calorie - a.calorie);
  } else if (selectedSort === 'name') {
    filteredRecipes = filteredRecipes.sort((a, b) => a.title.localeCompare(b.title));
  }

  // 카테고리별 분류
  const categorizedRecipes = {
    recommended: filteredRecipes.filter(r => r.recommended),
    protein: filteredRecipes.filter(r => r.tags.includes('단백질')),
    lowCalorie: filteredRecipes.filter(r => r.calorie < 300),
    vegan: filteredRecipes.filter(r => r.tags.includes('비건') || r.tags.includes('채식')),
    brunch: filteredRecipes.filter(r => r.tags.includes('브런치')),
    seafood: filteredRecipes.filter(r => r.tags.includes('해산물'))
  };

  return (
    <div className="app-container">
      <main className="main-content">
        <div className="page-container">
          <div className="fade-in-up">
            <h1 className="section-title">건강한 레시피 모음</h1>
            
            {/* 검색 및 필터 */}
            <div className="search-filter-container">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <div className="search-input-container" style={{ flex: 1, minWidth: '250px' }}>
                    <Search className="search-icon w-5 h-5" />
                    <input
                      type="text"
                      placeholder="레시피를 검색해보세요..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="search-input"
                    />
                  </div>
                  <select
                    value={selectedFilter}
                    onChange={(e) => setSelectedFilter(e.target.value)}
                    className="filter-select"
                    style={{ minWidth: '150px' }}
                  >
                    <option value="all">전체 카테고리</option>
                    <option value="recommended">추천</option>
                    <option value="단백질">단백질</option>
                    <option value="다이어트">다이어트</option>
                    <option value="저칼로리">저칼로리</option>
                    <option value="채식">채식</option>
                    <option value="비건">비건</option>
                    <option value="브런치">브런치</option>
                    <option value="해산물">해산물</option>
                  </select>
                  <select
                    value={selectedSort}
                    onChange={(e) => setSelectedSort(e.target.value)}
                    className="filter-select"
                    style={{ minWidth: '120px' }}
                  >
                    <option value="default">기본 정렬</option>
                    <option value="name">이름순</option>
                    <option value="calorie-low">칼로리 낮은순</option>
                    <option value="calorie-high">칼로리 높은순</option>
                  </select>
                </div>

                {/* 빠른 필터 버튼들 */}
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {[
                    { key: 'all', label: '전체', icon: '🍽️' },
                    { key: 'recommended', label: '추천', icon: '⭐' },
                    { key: '저칼로리', label: '저칼로리', icon: '🥗' },
                    { key: '단백질', label: '고단백', icon: '💪' },
                    { key: '비건', label: '비건', icon: '🌱' }
                  ].map(filter => (
                    <button
                      key={filter.key}
                      onClick={() => setSelectedFilter(filter.key)}
                      style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        border: 'none',
                        backgroundColor: selectedFilter === filter.key ? '#059669' : '#f3f4f6',
                        color: selectedFilter === filter.key ? 'white' : '#374151',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {filter.icon} {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 검색 결과 통계 */}
              {searchTerm || selectedFilter !== 'all' ? (
                <div className="search-result-alert">
                  <p>
                    <span style={{ fontWeight: '600' }}>{filteredRecipes.length}개</span>의 레시피를 찾았습니다
                    {searchTerm && ` "${searchTerm}"에 대한 검색 결과`}
                  </p>
                </div>
              ) : null}
            </div>
          </div>

          {/* 카테고리별 슬라이더 */}
          {selectedFilter === 'all' && !searchTerm ? (
            <div>
              {categorizedRecipes.recommended.length > 0 && (
                <RecipeSlider 
                  recipes={categorizedRecipes.recommended} 
                  title="🌟 추천 레시피" 
                  onRecipeClick={onRecipeClick}
                />
              )}
              {categorizedRecipes.protein.length > 0 && (
                <RecipeSlider 
                  recipes={categorizedRecipes.protein} 
                  title="💪 고단백 레시피" 
                  onRecipeClick={onRecipeClick}
                />
              )}
              {categorizedRecipes.lowCalorie.length > 0 && (
                <RecipeSlider 
                  recipes={categorizedRecipes.lowCalorie} 
                  title="🥗 저칼로리 레시피 (300kcal 미만)" 
                  onRecipeClick={onRecipeClick}
                />
              )}
              {categorizedRecipes.vegan.length > 0 && (
                <RecipeSlider 
                  recipes={categorizedRecipes.vegan} 
                  title="🌱 채식/비건 레시피" 
                  onRecipeClick={onRecipeClick}
                />
              )}
              {categorizedRecipes.seafood.length > 0 && (
                <RecipeSlider 
                  recipes={categorizedRecipes.seafood} 
                  title="🦐 해산물 레시피" 
                  onRecipeClick={onRecipeClick}
                />
              )}
              {categorizedRecipes.brunch.length > 0 && (
                <RecipeSlider 
                  recipes={categorizedRecipes.brunch} 
                  title="🍳 브런치 레시피" 
                  onRecipeClick={onRecipeClick}
                />
              )}
            </div>
          ) : (
            // 검색/필터 결과
            <div>
              {filteredRecipes.length > 0 ? (
                <RecipeSlider 
                  recipes={filteredRecipes} 
                  title={searchTerm ? `"${searchTerm}" 검색 결과` : `${selectedFilter} 레시피`} 
                  onRecipeClick={onRecipeClick}
                />
              ) : (
                <div className="empty-state">
                  <div className="empty-state-icon">🍽️</div>
                  <h3 className="empty-state-title">검색 결과가 없습니다</h3>
                  <p className="empty-state-description">
                    다른 검색어나 필터를 시도해보세요.
                  </p>
                  <button 
                    className="empty-state-button"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedFilter('all');
                      setSelectedSort('default');
                    }}
                  >
                    전체 레시피 보기
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MealsPage;