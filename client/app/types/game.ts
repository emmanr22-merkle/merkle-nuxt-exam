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
    name: string;
  };
}

export interface GameStats {
  average_rating: number;
  total_reviews: number;
}

export interface GameWithStats extends Game, GameStats {}

export interface GameDetailsResponse extends Game {
  developer: {
    name: string;
  };
  reviews: {
    id: number;
    review_text: string;
    rating: number | null;
    user: {
      username: string;
    };
  }[];
}

export interface GameDetails extends GameDetailsResponse, GameStats {}