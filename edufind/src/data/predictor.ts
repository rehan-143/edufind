import { PredictorResult } from '../types/predictor';

export const predictorData: Record<string, PredictorResult[]> = {
  'JEE Main': [
    { max: 1000,  name: 'NIT Trichy',    loc: 'Tamil Nadu', cutoff: '≤1,000',  chance: 95 },
    { max: 5000,  name: 'NIT Surathkal', loc: 'Karnataka',  cutoff: '≤5,000',  chance: 85 },
    { max: 15000, name: 'VIT Vellore',   loc: 'Tamil Nadu', cutoff: '≤15,000', chance: 75 },
    { max: 50000, name: 'Manipal MIT',   loc: 'Karnataka',  cutoff: '≤50,000', chance: 60 },
  ],
  'JEE Advanced': [
    { max: 200,  name: 'IISc Bangalore', loc: 'Karnataka',   cutoff: '≤200',   chance: 95 },
    { max: 500,  name: 'IIT Bombay',     loc: 'Mumbai',      cutoff: '≤500',   chance: 90 },
    { max: 1000, name: 'IIT Delhi',      loc: 'New Delhi',   cutoff: '≤1,000', chance: 85 },
    { max: 2000, name: 'IIT Madras',     loc: 'Chennai',     cutoff: '≤2,000', chance: 80 },
    { max: 5000, name: 'IIT Kharagpur',  loc: 'West Bengal', cutoff: '≤5,000', chance: 70 },
  ],
  'CAT': [
    { max: 50,   name: 'IIM Ahmedabad', loc: 'Gujarat',     cutoff: '≤50',    chance: 95 },
    { max: 200,  name: 'IIM Bangalore', loc: 'Karnataka',   cutoff: '≤200',   chance: 88 },
    { max: 500,  name: 'IIM Calcutta',  loc: 'West Bengal', cutoff: '≤500',   chance: 82 },
    { max: 2000, name: 'MDI Gurgaon',   loc: 'Haryana',     cutoff: '≤2,000', chance: 72 },
    { max: 5000, name: 'IMT Ghaziabad', loc: 'UP',          cutoff: '≤5,000', chance: 60 },
  ],
  'GATE': [
    { max: 50,   name: 'IISc Bangalore',    loc: 'Karnataka',  cutoff: '≤50',    chance: 95 },
    { max: 200,  name: 'IIT Bombay MTech',  loc: 'Mumbai',     cutoff: '≤200',   chance: 88 },
    { max: 500,  name: 'IIT Delhi MTech',   loc: 'New Delhi',  cutoff: '≤500',   chance: 82 },
    { max: 1500, name: 'NIT Trichy MTech',  loc: 'Tamil Nadu', cutoff: '≤1,500', chance: 70 },
  ],
};