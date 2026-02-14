
export interface Photo {
  id: string;
  url: string;
  category: 'Portrait' | 'Landscape' | 'Editorial' | 'Street';
  title: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
  imageUrl?: string;
}

export interface BookingDetails {
  name: string;
  email: string;
  date: string;
  type: string;
  message: string;
}
