import React from 'react';
import { Clock, Star, Heart, Share2, X } from 'lucide-react';

const RecipeModal = ({ recipe, onClose }) => {
  if (!recipe) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content slide-in-left">
        <div style={{ position: 'relative' }}>
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            className="modal-image"
            onError={(e) => {
              e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDYwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjMwMCIgY3k9IjE1MCIgcj0iNjAiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+';
            }}
          />
          <button className="close-button" onClick={onClose} aria-label="모달 닫기">
            <X className="w-5 h-5" />
          </button>
          {recipe.recommended && (
            <div className="featured-badge">
              <Star className="w-4 h-4" />
              추천 레시피
            </div>
          )}
        </div>
        
        <div className="modal-body">
          <div className="modal-header">
            <h2 className="modal-title">{recipe.title}</h2>
            <div className="modal-actions">
              <button className="modal-action-button" aria-label="좋아요">
                <Heart className="w-5 h-5 text-gray-600" />
              </button>
              <button className="modal-action-button" aria-label="공유하기">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem', color: '#6b7280' }}>
            <Clock className="w-5 h-5 mr-2" />
            <span style={{ fontSize: '1.1rem', fontWeight: '600', color: '#059669' }}>
              {recipe.calorie} kcal
            </span>
          </div>
          
          <p style={{ color: '#374151', fontSize: '1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            {recipe.description}
          </p>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {recipe.tags.map((tag, index) => (
              <span key={index} className="recipe-tag" style={{ fontSize: '0.9rem' }}>
                {tag}
              </span>
            ))}
          </div>
          
          <div style={{ 
            background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)', 
            padding: '1.5rem', 
            borderRadius: '12px', 
            marginBottom: '1rem',
            border: '1px solid rgba(5, 150, 105, 0.2)'
          }}>
            <h3 style={{ fontWeight: '600', color: '#065f46', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
              영양 정보
            </h3>
            <p style={{ color: '#047857', fontSize: '0.95rem', lineHeight: '1.5' }}>
              이 레시피는 균형잡힌 영양소를 제공하며, 건강한 식단 관리에 도움이 됩니다. 
              {recipe.calorie < 300 ? ' 저칼로리 식품으로 다이어트에 적합합니다.' : 
               recipe.calorie > 400 ? ' 든든한 한 끼 식사로 활용하기 좋습니다.' : 
               ' 적정 칼로리로 일상 식사에 안성맞춤입니다.'}
            </p>
          </div>
          
          <div style={{ 
            background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', 
            padding: '1.5rem', 
            borderRadius: '12px',
            border: '1px solid rgba(59, 130, 246, 0.2)'
          }}>
            <h3 style={{ fontWeight: '600', color: '#1e40af', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
              요리 팁
            </h3>
            <p style={{ color: '#1e40af', fontSize: '0.95rem', lineHeight: '1.5' }}>
              신선한 재료를 사용하고 적절한 조리법으로 영양소 손실을 최소화하세요. 
              {recipe.tags.includes('비건') ? ' 식물성 재료만 사용하여 환경에도 도움이 됩니다.' :
               recipe.tags.includes('단백질') ? ' 충분한 단백질 섭취로 근육 건강을 챙기세요.' :
               ' 다양한 채소와 함께 섭취하면 더욱 영양가가 높아집니다.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;