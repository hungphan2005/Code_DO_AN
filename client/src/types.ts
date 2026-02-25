export interface User {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'user';
  avatar?: string;
}

export interface Post {
  id: number;
  userId: number;
  userName: string;
  userAvatar?: string;
  content: string;
  mediaType?: 'image' | 'video';
  mediaUrl?: string;
  createdAt: string;
}

export interface Group {
  id: number;
  name: string;
  description: string;
  createdBy: number;
}

export interface Message {
  id: number;
  senderId: number;
  receiverId?: number;
  groupId?: number;
  content: string;
  createdAt: string;
}
