import { GenerateContentCandidate } from "@google/genai";

export interface UserPreferences {
  mood: string;
  cuisine: string;
  company: string;
  location: string;
  useCurrentLocation: boolean;
  latitude?: number;
  longitude?: number;
  priceRange: string;
  customBudget?: string;
  dietaryRestrictions: string;
}

export interface RecommendationState {
  loading: boolean;
  error: string | null;
  result: string | null;
  candidates?: GenerateContentCandidate[];
}

export const MOODS = [
  "Cozy", "Romantic", "Energetic", "Quiet", "Professional", "Casual", "Fine Dining", "Hipster", "Party", "Traditional"
];

export const COMPANIES = [
  "Solo", "Date", "Friends", "Family", "Colleagues", "Business Meeting", "Large Group"
];

export const PRICES = [
  "Any", 
  "₹ (<500)", 
  "₹₹ (500-1500)", 
  "₹₹₹ (1500-3000)", 
  "₹₹₹₹ (3000+)"
];