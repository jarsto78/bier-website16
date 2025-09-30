
'use client';

import { Hero } from '@/components/hero'
import { FeaturedBeerStyles } from '@/components/featured-beer-styles'
import { FeaturedArticles } from '@/components/featured-articles'
import { Statistics } from '@/components/statistics'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Statistics />
      <FeaturedBeerStyles />
      <FeaturedArticles />
    </div>
  )
}
