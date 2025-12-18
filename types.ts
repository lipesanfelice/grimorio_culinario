
export type Unit = 'g' | 'kg' | 'ml' | 'l' | 'xícara' | 'c. sopa' | 'c. chá' | 'unidade' | 'pitada';

export interface Ingredient {
  name: string;
  amount: number;
  unit: Unit;
  baseAmount?: number; // For scaling
}

export interface Instruction {
  step: number;
  text: string;
}

export interface Nutrition {
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  text: string;
  date: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  story?: string; // The "blog" part
  image: string;
  prepTime: number; // minutes
  totalTime: number; // minutes
  servings: number;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  category: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  nutrition?: Nutrition;
  tags: string[];
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Collection {
  id: string;
  title: string;
  recipeIds: string[];
  coverImage?: string;
}
