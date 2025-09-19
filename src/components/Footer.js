import React from 'react';
import { ChefHat, Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-grid">
          <div className="footer-section">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
              <ChefHat className="w-8 h-8 text-green-400" />
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Healthy Bites</h3>
            </div>
            <p>
              건강한 라이프스타일을 위한 최고의 레시피 플랫폼입니다. 
              영양가 높고 맛있는 요리로 더 나은 삶을 만들어보세요.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '1rem' }}>
              <Heart className="w-5 h-5 text-red-400" />
              <span style={{ color: '#10b981' }}>건강한 식단, 행복한 일상</span>
            </div>
          </div>

          <div className="footer-section">
            <h3>빠른 링크</h3>
            <ul>
              <li><a href="/">홈</a></li>
              <li><a href="/meals">식단관리</a></li>
              <li><a href="/tips">건강 팁</a></li>
              <li><a href="/about">소개</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>카테고리</h3>
            <ul>
              <li><a href="/meals?filter=recommended">추천 레시피</a></li>
              <li><a href="/meals?filter=단백질">고단백 요리</a></li>
              <li><a href="/meals?filter=저칼로리">다이어트 레시피</a></li>
              <li><a href="/meals?filter=비건">비건 요리</a></li>
              <li><a href="/meals?filter=브런치">브런치 메뉴</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>연락처</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
              <Mail className="w-4 h-4" />
              <span>Hwan@Korea.co.kr</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
              <Phone className="w-4 h-4" />
              <span>02-700-1004</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin className="w-4 h-4" />
              <span>서울시 강서구 화곡동 MBC 아카데미</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="social-links">
            <a href="#" className="social-link" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="social-link" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="social-link" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="social-link" aria-label="Youtube">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
          <p>© {currentYear} Healthy Bites. All rights reserved. Made with ❤️ for healthy living.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;