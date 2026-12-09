export interface Game {
  id: number;
  images: {
    id: number;
    image_url: string;
    image_type: "Screenshot" | "Cover" | "Artwork";
  }[];
  title: string;
  description: string;
  release_date: string;
  genre: {
    id: number;
    name: string;
  };
}

export interface GameStats {
  average_rating: number;
  total_reviews: number;
}

export interface GameWithStats extends Game, GameStats {}