import { colleges } from '../data/colleges'
import { iitCutoffs } from '../data/iitCutoffs'

export type IitPrediction = {
  college: string
  location: string
  branch: string
  closingRank: number
  chance: number
}

const CATEGORY_ALIASES: Record<string, string> = {
  general: 'OPEN', open: 'OPEN', gen: 'OPEN', ur: 'OPEN',
  obc: 'OBC-NCL', 'obc-ncl': 'OBC-NCL', 'obc ncl': 'OBC-NCL',
  ews: 'EWS', sc: 'SC', st: 'ST',
}

function getIitChance(rank: number, close: number) {
  if (rank <= close) {
    const ratio = rank / close
    return ratio <= 0.8 ? 90 : Math.round(90 - ((ratio - 0.8) / 0.2) * 29)
  }
  return Math.round(40 - ((rank - close) / (close * 0.1)) * 25)
}

export function predictIit(
  rank: number,
  category: string,
  gender: string,
  branch?: string,
  state?: string,
  limit = 12,
): IitPrediction[] {
  const cat = CATEGORY_ALIASES[category.trim().toLowerCase()] ?? category.toUpperCase()
  const isFemale = gender.trim().toLowerCase().startsWith('f')
  const branchKey = (branch ?? '').trim().toLowerCase().replace(/^cse$/, 'computer science')

  const best = new Map<string, IitPrediction & { close: number }>()
  iitCutoffs.forEach(c => {
    if (c.category !== cat) return
    if (!isFemale && c.gender === 'Female-only') return
    if (rank > c.closeRank * 1.1) return
    if (branchKey && !c.branch.toLowerCase().includes(branchKey)) return
    const college = colleges.find(x => x.id === c.collegeId)
    if (!college) return
    if (state && state !== 'Any state' && college.state.toLowerCase() !== state.toLowerCase()) return
    const key = c.collegeId + c.branch
    const old = best.get(key)
    if (old && old.close >= c.closeRank) return
    best.set(key, {
      college: college.name,
      location: college.location,
      branch: c.branch,
      closingRank: c.closeRank,
      chance: getIitChance(rank, c.closeRank),
      close: c.closeRank,
    })
  })

  return Array.from(best.values())
    .sort((a, b) => a.close - b.close)
    .slice(0, limit)
    .map(({ close, ...rest }) => rest)
}