import React from 'react';
import { ChefHat } from 'lucide-react';

const AboutPage = () => (
  <div className="max-w-4xl mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold text-gray-800 mb-8">About Healthy Bites</h1>
    
    <div className="bg-white p-8 rounded-xl shadow-lg mb-8">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ChefHat className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">건강한 라이프스타일을 위한 동반자</h2>
      </div>
      
      <p className="text-lg text-gray-700 leading-relaxed mb-6 text-center">
        Healthy Bites는 20가지의 엄선된 건강 레시피를 통해<br />
        여러분의 건강한 식단 관리를 돕는 플랫폼입니다.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">🎯 우리의 목표</h3>
          <ul className="text-gray-700 space-y-2">
            <li>• 영양균형이 잡힌 레시피 제공</li>
            <li>• 칼로리 관리를 통한 건강 증진</li>
            <li>• 다양한 식단 옵션으로 선택의 폭 확대</li>
            <li>• 지속 가능한 건강한 식생활 습관 형성</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">✨ 특별한 기능</h3>
          <ul className="text-gray-700 space-y-2">
            <li>• 슬라이더 형식의 직관적인 UI</li>
            <li>• 카테고리별 레시피 분류</li>
            <li>• 칼로리 및 태그 기반 검색</li>
            <li>• 전문가 추천 레시피 하이라이트</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="text-center bg-green-50 p-6 rounded-xl">
      <h3 className="text-xl font-semibold text-green-800 mb-2">함께 만들어가는 건강한 식단</h3>
      <p className="text-green-700">
        건강한 식단 관리의 첫 걸음을 Healthy Bites와 함께 시작하세요!
      </p>
    </div>
  </div>
);

export default AboutPage;