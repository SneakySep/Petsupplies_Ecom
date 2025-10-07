import { Dog, Cat, Bird, Fish, Rabbit } from 'lucide-react';
import { Category } from '../types';

interface CategoryFilterProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const categories = [
  { id: 'all' as Category, label: 'All Pets', icon: null },
  { id: 'dogs' as Category, label: 'Dogs', icon: Dog },
  { id: 'cats' as Category, label: 'Cats', icon: Cat },
  { id: 'birds' as Category, label: 'Birds', icon: Bird },
  { id: 'fish' as Category, label: 'Fish', icon: Fish },
  { id: 'small-pets' as Category, label: 'Small Pets', icon: Rabbit }
];

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Shop by Pet</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;

          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                isSelected
                  ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-xl'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {Icon && <Icon className="w-8 h-8 mb-2" />}
              {!Icon && <span className="text-3xl mb-2">🐾</span>}
              <span className="font-semibold text-sm">{category.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
