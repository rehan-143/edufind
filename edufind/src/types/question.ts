export interface Question {
  id: number;
  title: string;
  preview: string;
  tags: string[];
  answers: number;
  votes: number;
  time: string;
}

export interface Answer {
  id: number;
  author: string;
  initials: string;
  text: string;
  votes: number;
  time: string;
  bg: string;
  color: string;
}