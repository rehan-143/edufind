import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../lib/auth'
import { prisma } from '../../../lib/prisma'

// GET — fetch user's saved colleges
export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const saved = await prisma.savedCollege.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({ saved: saved.map((s: { collegeId: any }) => s.collegeId) })
}

// POST — save a college
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { collegeId } = await req.json()
  const userId = (session.user as any).id

  try {
    await prisma.savedCollege.create({ data: { userId, collegeId } })
    return NextResponse.json({ message: 'Saved' })
  } catch {
    // Already saved — ignore unique constraint error
    return NextResponse.json({ message: 'Already saved' })
  }
}

// DELETE — unsave a college
export async function DELETE(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { collegeId } = await req.json()
  const userId = (session.user as any).id

  await prisma.savedCollege.deleteMany({ where: { userId, collegeId } })
  return NextResponse.json({ message: 'Removed' })
}