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
  placement: number;
  emoji: string;
  bg: string;
  desc: string;
  courses: Course[];
}