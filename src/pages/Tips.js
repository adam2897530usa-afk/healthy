import React from 'react';

const TipsPage = () => (
  <div className="max-w-4xl mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold text-gray-800 mb-8">건강한 식단 관리 팁</h1>
    
    <div className="grid md:grid-cols-2 gap-6 mb-8">
      <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
        <h3 className="text-xl font-semibold text-green-800 mb-3">🥗 균형잡힌 식단</h3>
        <p className="text-green-700 leading-relaxed">
          탄수화물, 단백질, 지방을 2:1:1 비율로 섭취하고, 다양한 색깔의 채소를 포함시키세요.
        </p>
      </div>
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
        <h3 className="text-xl font-semibold text-blue-800 mb-3">💧 충분한 수분</h3>
        <p className="text-blue-700 leading-relaxed">
          하루 2-3리터의 물을 나누어 마시고, 식사 30분 전후로 물 섭취를 조절하세요.
        </p>
      </div>
      <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
        <h3 className="text-xl font-semibold text-orange-800 mb-3">⏰ 규칙적인 식사</h3>
        <p className="text-orange-700 leading-relaxed">
          하루 3끼를 정해진 시간에 먹고, 간식은 건강한 옵션으로 선택하세요.
        </p>
      </div>
      <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
        <h3 className="text-xl font-semibold text-purple-800 mb-3">🏃‍♀️ 운동과 병행</h3>
        <p className="text-purple-700 leading-relaxed">
          주 3-4회 유산소 운동과 근력 운동을 병행하여 효과를 극대화하세요.
        </p>
      </div>
    </div>

    <div className="bg-white p-8 rounded-xl shadow-lg">
      <h3 className="text-2xl font-semibold text-gray-800 mb-6">📊 칼로리별 레시피 가이드</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
          <div>
            <span className="font-semibold text-green-800">180-250 kcal</span>
            <p className="text-green-600 text-sm">가벼운 간식이나 아침식사</p>
          </div>
          <span className="text-green-600 text-sm">치아씨드 푸딩, 그릭 요거트 볼 등</span>
        </div>
        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
          <div>
            <span className="font-semibold text-blue-800">250-350 kcal</span>
            <p className="text-blue-600 text-sm">균형잡힌 한 끼 식사</p>
          </div>
          <span className="text-blue-600 text-sm">렌틸콩 수프, 퀴노아 채소볼 등</span>
        </div>
        <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
          <div>
            <span className="font-semibold text-orange-800">350-450 kcal</span>
            <p className="text-orange-600 text-sm">든든한 주식 메뉴</p>
          </div>
          <span className="text-orange-600 text-sm">연어 스테이크, 현미 채소볶음 등</span>
        </div>
      </div>
    </div>
  </div>
);

export default TipsPage;