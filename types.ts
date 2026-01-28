
export interface ActivityReview {
  id: string;
  title: string;
  rating: number;
  content: string;
  category: 'Cooking' | 'Academic' | 'Wellness' | 'Service' | 'Craft' | 'Eco-Day';
}

export interface ActivityIdea {
  id: number;
  name: string;
  recommended: boolean;
}
