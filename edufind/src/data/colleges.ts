import { College } from '../types/college';

export const colleges: College[] = [
  {
    id: 1, name: 'IIT Bombay', location: 'Mumbai', state: 'Maharashtra',
    type: 'govt', feesNum: 220000, fees: '2.2L', rating: 4.8,
    avgPkg: '22 LPA', placement: 95, emoji: '🏛️', bg: '#1340A8',
    desc: "India's premier engineering institution, consistently ranked #1. Known for research, placements, and alumni network.",
    courses: [
      { name: 'B.Tech CSE', dur: 4, fees: '₹2.2L/yr' },
      { name: 'B.Tech EE', dur: 4, fees: '₹2.2L/yr' },
      { name: 'M.Tech', dur: 2, fees: '₹1.2L/yr' },
    ],
  },
  {
    id: 2, name: 'IIT Delhi', location: 'New Delhi', state: 'Delhi',
    type: 'govt', feesNum: 210000, fees: '2.1L', rating: 4.7,
    avgPkg: '20 LPA', placement: 93, emoji: '🎓', bg: '#B91C1C',
    desc: 'One of the top technical universities in India, located in the heart of New Delhi with excellent industry connections.',
    courses: [
      { name: 'B.Tech CSE', dur: 4, fees: '₹2.1L/yr' },
      { name: 'B.Tech ME', dur: 4, fees: '₹2.1L/yr' },
      { name: 'MBA', dur: 2, fees: '₹3.5L/yr' },
    ],
  },
  {
    id: 3, name: 'IIT Madras', location: 'Chennai', state: 'Tamil Nadu',
    type: 'govt', feesNum: 230000, fees: '2.3L', rating: 4.7,
    avgPkg: '19 LPA', placement: 92, emoji: '🌊', bg: '#0369A1',
    desc: 'Top-ranked IIT with a lush green campus. Known for research and strong industry partnerships in South India.',
    courses: [
      { name: 'B.Tech CSE', dur: 4, fees: '₹2.3L/yr' },
      { name: 'B.Tech Naval', dur: 4, fees: '₹2.3L/yr' },
    ],
  },
  {
    id: 4, name: 'BITS Pilani', location: 'Pilani', state: 'Rajasthan',
    type: 'deemed', feesNum: 580000, fees: '5.8L', rating: 4.5,
    avgPkg: '16 LPA', placement: 88, emoji: '🏜️', bg: '#92400E',
    desc: 'Premier deemed university offering dual degrees and practice school program. Strong industry linkages.',
    courses: [
      { name: 'B.E. CSE', dur: 4, fees: '₹5.8L/yr' },
      { name: 'B.E. ECE', dur: 4, fees: '₹5.8L/yr' },
      { name: 'MSc Physics', dur: 2, fees: '₹4L/yr' },
    ],
  },
  {
    id: 5, name: 'NIT Trichy', location: 'Tiruchirappalli', state: 'Tamil Nadu',
    type: 'govt', feesNum: 150000, fees: '1.5L', rating: 4.3,
    avgPkg: '12 LPA', placement: 85, emoji: '🔧', bg: '#065F46',
    desc: 'Top NIT with excellent facilities and strong alumni network, especially in core engineering sectors.',
    courses: [
      { name: 'B.Tech CSE', dur: 4, fees: '₹1.5L/yr' },
      { name: 'B.Tech Mech', dur: 4, fees: '₹1.5L/yr' },
    ],
  },
  {
    id: 6, name: 'VIT Vellore', location: 'Vellore', state: 'Tamil Nadu',
    type: 'private', feesNum: 390000, fees: '3.9L', rating: 4.0,
    avgPkg: '8 LPA', placement: 78, emoji: '🌿', bg: '#5B21B6',
    desc: 'Large private university with modern infrastructure. Offers 200+ programs and strong IT placement record.',
    courses: [
      { name: 'B.Tech CSE', dur: 4, fees: '₹3.9L/yr' },
      { name: 'B.Tech AIML', dur: 4, fees: '₹4.2L/yr' },
      { name: 'MBA', dur: 2, fees: '₹2.5L/yr' },
    ],
  },
  {
    id: 7, name: 'IIT Kharagpur', location: 'Kharagpur', state: 'West Bengal',
    type: 'govt', feesNum: 220000, fees: '2.2L', rating: 4.6,
    avgPkg: '18 LPA', placement: 91, emoji: '🚂', bg: '#1E40AF',
    desc: "India's first IIT, established in 1951. Sprawling campus with 22,000+ students and 19 departments.",
    courses: [
      { name: 'B.Tech CSE', dur: 4, fees: '₹2.2L/yr' },
      { name: 'B.Tech Civil', dur: 4, fees: '₹2.2L/yr' },
      { name: 'M.Tech', dur: 2, fees: '₹1.5L/yr' },
    ],
  },
  {
    id: 8, name: 'Manipal MIT', location: 'Manipal', state: 'Karnataka',
    type: 'private', feesNum: 450000, fees: '4.5L', rating: 3.9,
    avgPkg: '7 LPA', placement: 72, emoji: '🏥', bg: '#7C2D12',
    desc: 'Leading private tech institution with strong healthcare and IT programs. International collaborations.',
    courses: [
      { name: 'B.Tech CSE', dur: 4, fees: '₹4.5L/yr' },
      { name: 'MBBS', dur: 5, fees: '₹7L/yr' },
    ],
  },
  {
    id: 9, name: 'IISc Bangalore', location: 'Bangalore', state: 'Karnataka',
    type: 'govt', feesNum: 180000, fees: '1.8L', rating: 4.9,
    avgPkg: '25 LPA', placement: 97, emoji: '🔬', bg: '#134E4A',
    desc: "India's top research institution. Focus on science and technology research with the highest research output.",
    courses: [
      { name: 'B.Res', dur: 4, fees: '₹1.8L/yr' },
      { name: 'M.Tech', dur: 2, fees: '₹1L/yr' },
      { name: 'PhD', dur: 5, fees: '₹0.5L/yr' },
    ],
  },
  {
    id: 10, name: 'NIT Surathkal', location: 'Mangalore', state: 'Karnataka',
    type: 'govt', feesNum: 160000, fees: '1.6L', rating: 4.2,
    avgPkg: '11 LPA', placement: 83, emoji: '🌊', bg: '#0C4A6E',
    desc: 'Coastal NIT known for IT and engineering. Beautiful campus overlooking the Arabian Sea.',
    courses: [
      { name: 'B.Tech CSE', dur: 4, fees: '₹1.6L/yr' },
      { name: 'B.Tech ECE', dur: 4, fees: '₹1.6L/yr' },
    ],
  },
];