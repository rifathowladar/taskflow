import {
  Briefcase, Home, User, ShoppingCart, BookOpen, Heart, Dumbbell,
  Plane, Wallet, Code, Music, Lightbulb, Tag,
} from 'lucide-react';

export const CATEGORY_ICONS = {
  briefcase: Briefcase,
  home: Home,
  user: User,
  cart: ShoppingCart,
  book: BookOpen,
  heart: Heart,
  fitness: Dumbbell,
  travel: Plane,
  money: Wallet,
  code: Code,
  music: Music,
  idea: Lightbulb,
};

export const getCategoryIcon = (key) => CATEGORY_ICONS[key] || Tag;
