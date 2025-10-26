import React, { useEffect, useRef, useState } from 'react';
import { BENEFITS_DATA, RECIPES_DATA } from '../constants';
import { Benefit, Recipe } from '../types';
import RecipeModal from '../components/RecipeModal';

const BenefitCard: React.FC<{ benefit: Benefit }> = ({ benefit }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-t-4 border-brand-gold h-full">
      <div className="flex justify-center mb-4">
        {benefit.icon}
      </div>
      <h3 className="text-2xl font-bold text-brand-primary mb-3">{benefit.title}</h3>
      <p className="text-brand-secondary leading-relaxed">{benefit.description}</p>
    </div>
  );
};

const RecipeCard: React.FC<{ recipe: Recipe, onClick: () => void }> = ({ recipe, onClick }) => {
    const categoryColorClass = recipe.categoryColor.startsWith('#') || recipe.categoryColor.startsWith('rgb')
        ? `bg-[${recipe.categoryColor}]/20 text-[${recipe.categoryColor}]`
        : `bg-${recipe.categoryColor}/20 text-${recipe.categoryColor}`;

    return (
        <div 
            className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer"
            onClick={onClick}
        >
            <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-48 object-cover" />
            <div className="p-6">
                <span className={`inline-block text-sm font-semibold px-3 py-1 rounded-full mb-2 ${categoryColorClass}`}>
                    {recipe.category}
                </span>
                <h3 className="text-xl font-bold text-brand-dark-text">{recipe.title}</h3>
                <p className="text-brand-secondary mt-2">{recipe.description}</p>
            </div>
        </div>
    );
};


const BenefitsPage: React.FC = () => {
  const benefitsContainerRef = useRef<HTMLDivElement>(null);
  const factsContainerRef = useRef<HTMLDivElement>(null);
  const recipesContainerRef = useRef<HTMLDivElement>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const card = entry.target as HTMLElement;
            const index = parseInt(card.dataset.index || '0', 10);

            // A slight delay based on index for a stagger effect
            setTimeout(() => {
              card.classList.remove('opacity-0', 'translate-y-5');
              card.classList.add('opacity-100', 'translate-y-0');
            }, 150 * (index % 3)); // Stagger animation for each row

            observer.unobserve(card); // Animate only once
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
      }
    );

    const observeChildren = (containerRef: React.RefObject<HTMLDivElement>) => {
        const currentContainer = containerRef.current;
        if (currentContainer) {
            const children = Array.from(currentContainer.children);
            children.forEach((child) => {
                observer.observe(child as HTMLElement);
            });
        }
    };

    observeChildren(benefitsContainerRef);
    observeChildren(factsContainerRef);
    observeChildren(recipesContainerRef);

    return () => {
        const containers = [benefitsContainerRef, factsContainerRef, recipesContainerRef];
        containers.forEach(containerRef => {
            if(containerRef.current) {
                const children = Array.from(containerRef.current.children);
                children.forEach(child => observer.unobserve(child as HTMLElement));
            }
        });
    };
  }, []);

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-brand-primary">كنوز صحية في كل قطرة وحبة</h1>
        <p className="text-lg text-brand-secondary mt-4 max-w-3xl mx-auto">
          التمور وزيت الزيتون ليسا مجرد طعام لذيذ، بل هما صيدلية طبيعية غنية بالفوائد التي تدعم صحتكم وحيويتكم.
        </p>
      </div>
      <div ref={benefitsContainerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BENEFITS_DATA.map((benefit, index) => (
          <div
            key={index}
            data-index={index}
            // Initial state for animation: invisible and shifted down
            className="opacity-0 transform translate-y-5 transition-all duration-500 ease-out"
          >
            <BenefitCard benefit={benefit} />
          </div>
        ))}
      </div>

      {/* Unique Facts Section */}
      <section className="mt-24">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">هل تعلم؟ حقائق مدهشة</h2>
            <p className="text-lg text-brand-secondary mt-4 max-w-3xl mx-auto">
                معلومات شيقة قد لا تعرفها عن كنوز الطبيعة.
            </p>
        </div>
        <div ref={factsContainerRef} className="grid md:grid-cols-3 gap-8">
            <div className="bg-brand-primary/5 p-6 rounded-lg text-center opacity-0 transform translate-y-5 transition-all duration-500 ease-out" data-index="0">
                <h3 className="text-xl font-bold text-brand-dark-text mb-2">شجرة الحياة</h3>
                <p className="text-brand-secondary">تُعرف شجرة النخيل بـ "شجرة الحياة" في الشرق الأوسط لقدرتها على توفير الغذاء والمأوى والظل لأكثر من 100 عام.</p>
            </div>
            <div className="bg-brand-primary/5 p-6 rounded-lg text-center opacity-0 transform translate-y-5 transition-all duration-500 ease-out" data-index="1">
                <h3 className="text-xl font-bold text-brand-dark-text mb-2">الذهب السائل</h3>
                <p className="text-brand-secondary">أطلق الشاعر الإغريقي هوميروس على زيت الزيتون اسم "الذهب السائل" تقديرًا لقيمته الغذائية والاقتصادية العظيمة.</p>
            </div>
            <div className="bg-brand-primary/5 p-6 rounded-lg text-center opacity-0 transform translate-y-5 transition-all duration-500 ease-out" data-index="2">
                <h3 className="text-xl font-bold text-brand-dark-text mb-2">طعام رواد الفضاء</h3>
                <p className="text-brand-secondary">يعتبر التمر من الأطعمة المثالية لرواد الفضاء لأنه خفيف الوزن، غني بالطاقة، وله فترة صلاحية طويلة.</p>
            </div>
        </div>
      </section>

      {/* Recipes Section */}
      <section className="mt-24">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">وصفات صحية ولذيذة</h2>
            <p className="text-lg text-brand-secondary mt-4 max-w-3xl mx-auto">
                استلهم من هذه الأفكار لدمج التمر وزيت الزيتون في نظامك الغذائي اليومي.
            </p>
        </div>
        <div ref={recipesContainerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {RECIPES_DATA.map((recipe, index) => (
                <div
                    key={index}
                    data-index={index}
                    className="opacity-0 transform translate-y-5 transition-all duration-500 ease-out"
                >
                    <RecipeCard recipe={recipe} onClick={() => setSelectedRecipe(recipe)} />
                </div>
            ))}
        </div>
      </section>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
};

export default BenefitsPage;