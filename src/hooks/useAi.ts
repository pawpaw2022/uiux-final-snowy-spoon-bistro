import { useState } from 'react';
import { MenuItem, AiRecommendation, AiCopyResult } from '../types';
import { menuItems } from '../data/menu';

interface MealElfParams {
  peopleCount: number;
  budgetPerPerson: number;
  spiceLevel: string;
  dietaryPreferences: string[];
  additionalNotes: string;
}

export function useAiMealElf() {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AiRecommendation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getRecommendation = async (params: MealElfParams): Promise<void> => {
    setLoading(true);
    setError(null);

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      // Mock AI logic - filter and recommend based on preferences
      let filteredItems = [...menuItems].filter(item => item.isAvailable);

      // Filter by dietary preferences
      if (params.dietaryPreferences.includes('vegetarian')) {
        filteredItems = filteredItems.filter(item => 
          item.tags.some(tag => tag.toLowerCase().includes('vegetarian'))
        );
      }

      // Filter by spice level
      if (params.spiceLevel === 'none') {
        filteredItems = filteredItems.filter(item => 
          !item.tags.some(tag => tag.toLowerCase().includes('spicy'))
        );
      }

      // Calculate budget
      const totalBudget = params.peopleCount * params.budgetPerPerson;
      
      // Select dishes within budget
      const recommended: MenuItem[] = [];
      let runningTotal = 0;

      // Prioritize Christmas specials
      const specials = filteredItems.filter(item => item.isChristmasSpecial);
      const regular = filteredItems.filter(item => !item.isChristmasSpecial);
      
      const sortedItems = [...specials, ...regular];

      for (const item of sortedItems) {
        if (runningTotal + item.price <= totalBudget && recommended.length < params.peopleCount + 2) {
          recommended.push(item);
          runningTotal += item.price;
        }
      }

      // Ensure we have at least one item per person if possible
      if (recommended.length < params.peopleCount) {
        const cheapest = filteredItems
          .filter(item => !recommended.includes(item))
          .sort((a, b) => a.price - b.price);
        
        for (const item of cheapest) {
          if (recommended.length >= params.peopleCount) break;
          recommended.push(item);
          runningTotal += item.price;
        }
      }

      const messages = [
        `Perfect picks for ${params.peopleCount} hungry ${params.peopleCount === 1 ? 'elf' : 'elves'}! 🎅`,
        `Santa's elves have assembled a festive feast for you! ❄️`,
        `Here's a cozy Christmas combo that'll warm your hearts! 🎄`,
        `The Christmas Meal Elf recommends these holiday favorites! 🦌`,
      ];

      setRecommendation({
        dishes: recommended,
        message: messages[Math.floor(Math.random() * messages.length)],
        totalCost: runningTotal,
      });
    } catch {
      setError('The Meal Elf encountered a snowstorm! Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return { loading, recommendation, error, getRecommendation };
}

interface CopyAssistantParams {
  dishName: string;
  currentDescription: string;
  style: 'appealing' | 'christmas' | 'translate-en' | 'translate-cn';
}

export function useAiMenuCopyAssistant() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiCopyResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateCopy = async (params: CopyAssistantParams): Promise<void> => {
    setLoading(true);
    setError(null);

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      let improved = params.currentDescription;

      switch (params.style) {
        case 'appealing':
          improved = `✨ ${params.dishName} - A culinary masterpiece that delights the senses! ${params.currentDescription} Each bite is crafted with love and the finest ingredients to bring joy to your table.`;
          break;
        case 'christmas':
          improved = `🎄 ${params.dishName} - A festive favorite that captures the magic of the holiday season! ${params.currentDescription} Perfect for sharing with loved ones around the Christmas table. Let the warmth of this dish fill your heart with holiday cheer! ❄️🎅`;
          break;
        case 'translate-en':
          // Mock translation - in real app, this would call a translation API
          improved = `[English] ${params.currentDescription}`;
          break;
        case 'translate-cn':
          // Mock Chinese translation
          improved = `[中文翻译] ${params.dishName} - 美味佳肴，为您的餐桌带来欢乐。精选食材，用心烹饪，每一口都是享受。`;
          break;
      }

      setResult({
        original: params.currentDescription,
        improved,
        style: params.style,
      });
    } catch {
      setError('The AI elves are taking a break. Please try again!');
    } finally {
      setLoading(false);
    }
  };

  return { loading, result, error, generateCopy, setResult };
}

