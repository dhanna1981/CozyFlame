import Link from 'next/link'
import { readJSON } from '../../lib/jsonstore'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Essential Oils - CozyFlame',
  description: 'Shop our premium collection of essential oils. Buy any 3 for just $24.95! Lavender, Eucalyptus, Peppermint, and more.',
  keywords: ['essential oils', 'aromatherapy', 'lavender oil', 'eucalyptus oil', 'diffuser oils'],
}

export default async function OilsPage() {
  const seed = await readJSON('seed.json')
  const oils = (seed.products || []).filter((p: any) => p.type === 'OIL')
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold">Essential Oils</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {oils.map((o: any) => (
          <Link key={o.id} href={`/product/${o.slug}`} className="p-4 border rounded">
            <h2 className="font-semibold">{o.title}</h2>
            <div className="text-sm text-gray-600">{o.scentNotes}</div>
            <div className="mt-2">${(o.priceCents/100).toFixed(2)}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
