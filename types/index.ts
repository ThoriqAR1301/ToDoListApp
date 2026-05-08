export type Priority = 'high' | 'steady' | 'low';
export type TaskCategory = 'Design' | 'Strategic' | 'Deep Work' | 'Meetings' | string;

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  hasAttachment?: boolean;
}

export interface Collaborator {
  id: string;
  name: string;
  avatar?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  category?: TaskCategory;
  date: string;       
  time?: string;      
  completed: boolean;
  subtasks: Subtask[];
  collaborators: Collaborator[];
  imageUri?: string;
  tags?: string[];
  duration?: string;  
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  bio?: string;
  location?: string;
  theme: string;
  avatar?: string;
  memberSince: string;
  isPremium: boolean;
}