import React from 'react';
import { Recipe } from '../types';

interface RecipeModalProps {
  recipe: Recipe;
  onClose: () => void;
}

const RecipeModal: React.FC<RecipeModalProps> = ({ recipe, onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4 backdrop-blur-sm"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform transition-all duration-300 ease-out animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-64 object-cover rounded-t-lg" />
          <button
            onClick={onClose}
            className="absolute top-4 left-4 bg-white/70 rounded-full p-2 text-brand-primary hover:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold"
            aria-label="إغلاق"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div className="p-8">
          <h2 className="text-3xl font-bold text-brand-primary mb-4">{recipe.title}</h2>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-brand-dark-text mb-3 border-b-2 border-brand-gold pb-2">المكونات</h3>
            <ul className="list-disc list-inside space-y-2 text-brand-secondary">
              {recipe.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-brand-dark-text mb-3 border-b-2 border-brand-gold pb-2">طريقة التحضير</h3>
            <ol className="list-decimal list-inside space-y-3 text-brand-secondary leading-relaxed">
              {recipe.instructions.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default RecipeModal;
