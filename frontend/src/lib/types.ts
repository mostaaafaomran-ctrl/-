export interface Item {
  _id: string;
  name: string;
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  price: number;
  imageUrl?: string;
  type: string;
}

export interface InventoryItem {
  _id: string;
  item: Item;
  equipped: boolean;
}

export interface User {
  _id: string;
  username: string;
  email: string;
  coins: number;
  energy: number;
  maxEnergy: number;
  level: number;
  xp: number;
  skills: {
    luck: number;
    speed: number;
    detection: number;
  };
  inventory: InventoryItem[];
  lobbySize: number;
  lastDaily?: string;
  vip: boolean;
}

export interface Auction {
  _id: string;
  seller: {
    _id: string;
    username: string;
  };
  item: Item;
  startPrice: number;
  currentBid: number;
  highestBidder?: string;
  endTime: string;
  status: 'active' | 'ended' | 'cancelled';
}

export interface Reward {
  name: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  value: number;
}
