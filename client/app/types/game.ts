export interface Game {
  images: {
    id: number;
    image_url: string;
    image_type: string;
  }[];
  title: string;
  description: string;
  release_date: string;
  genre: {
    id: number;
    name: string;
  }
}

export interface GameWithStats extends Game {
  average_rating: number | null;
  total_reviews: number;
}