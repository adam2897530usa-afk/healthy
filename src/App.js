import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';


import Footer from './components/Footer';   

import Navbar from './components/Navbar';
import RecipeModal from './components/RecipeModal';
import HomePage from './pages/Home';
import MealsPage from './pages/Meals';
import TipsPage from './pages/Tips';
import AboutPage from './pages/About';
import { recipesData } from './data/recipesData';

function App() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const recipes = recipesData.recipes;

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const closeModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage recipes={recipes} onRecipeClick={handleRecipeClick} />} />
          <Route path="/meals" element={<MealsPage recipes={recipes} onRecipeClick={handleRecipeClick} />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
        {selectedRecipe && (
          <RecipeModal recipe={selectedRecipe} onClose={closeModal} />
        )}
      </div>
      <Footer />
    </Router>
  );
}

export default App;