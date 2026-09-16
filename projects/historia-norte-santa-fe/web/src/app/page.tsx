import Link from 'next/link'
import { client } from '@/lib/sanity'
import { COUNTS } from '@/lib/queries'
import { HomeClient } from '@/components/HomeClient'

export default async function Home() {
  let counts = { documentos: 0, narrativas: 0, actores: 0 }
  try {
    counts = await client.fetch(COUNTS)
  } catch {}

  return <HomeClient counts={counts} />
}
