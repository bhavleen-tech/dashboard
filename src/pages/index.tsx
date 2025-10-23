import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-semibold mb-4">Next.js Sales Dashboard</h1>
        <Link href="/dashboard" className="px-4 py-2 bg-blue-600 text-white rounded">Open Dashboard</Link>
      </div>
    </main>
  )
}