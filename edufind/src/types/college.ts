export interface Course {
  name: string;
  dur: number;
  fees: string;
}

export interface College {
  id: number;
  name: string;
  location: string;
  state: string;
  type: 'govt' | 'private' | 'deemed';
  feesNum: number;
  fees: string;
  rating: number;
  avgPkg: string;
  highestPkg?: string;
  placement: number;
  emoji: string;
  bg: string;
  desc: string;
  courses: Course[];
}

export interface Cutoff {
  collegeId: number;
  branch: string;
  category: 'OPEN' | 'EWS' | 'OBC-NCL' | 'SC' | 'ST';
  gender: 'Gender-Neutral' | 'Female-only';
  openRank: number;
  closeRank: number;
  year: number;
  round: number;
}