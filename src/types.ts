export interface TourStop {
  id: string;
  college: string;
  venue: string;
  city: string;
  state: string;
  date: string; // ISO date or display string
  rawDate: Date;
  ticketsRemaining: number;
  totalCapacity: number;
  price: number;
  soldOut: boolean;
  vipRemaining: number;
}

export interface WhiteLie {
  id: string;
  text: string;
  category: "romance" | "academics" | "party" | "social" | "general";
  username: string;
  college: string;
  likes: number;
  likedByUser?: boolean;
  timestamp: string;
}

export interface UserTicket {
  id: string;
  stopId: string;
  buyerName: string;
  buyerEmail: string;
  shirtLie: string;
  ticketType: "GA" | "VIP_ALL_ACCESS";
  qrCodeValue: string;
  purchaseDate: string;
}

export interface CampusVote {
  id: string;
  college: string;
  votes: number;
}
