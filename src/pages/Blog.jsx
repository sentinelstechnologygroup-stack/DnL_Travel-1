import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import CTABand from '@/components/shared/CTABand';
import { motion } from 'framer-motion';

const posts = [
  {
    id: '1',
    title: '10 Reasons to Use a Travel Advisor Instead of Booking Online',
    excerpt: 'Think booking online saves you money? Here\'s why a travel advisor actually gets you better deals, better rooms, and better experiences.',
    category: 'Travel Tips',
    date: 'March 15, 2026',
    image: '/images/blog/blog-post-01.png',
  },
  {
    id: '2',
    title: 'The Ultimate Caribbean Packing List: What to Bring (and Leave Behind)',
    excerpt: 'Heading to the Caribbean? Our curated packing list ensures you have everything you need for a perfect beach vacation.',
    category: 'Packing Guides',
    date: 'March 8, 2026',
    image: '/images/blog/blog-post-2.png',
  },
  {
    id: '3',
    title: 'First-Time Cruiser? Everything You Need to Know Before You Board',
    excerpt: 'From choosing the right ship to packing tips and onboard etiquette — your complete guide to cruising for the first time.',
    category: 'Cruise News',
    date: 'March 1, 2026',
    image: '/images/blog/blog-post-3.png ',
  },
  {
    id: '4',
    title: 'Europe in 2026: Top Destinations and When to Visit',
    excerpt: 'Planning a European getaway? Here are the trending destinations for 2026, plus the best months to visit each one.',
    category: 'Destination Guides',
    date: 'February 22, 2026',
    image: '/images/blog/blog-post-4.png',
  },
  {
    id: '5',
    title: 'How to Plan the Perfect Honeymoon: A Step-by-Step Guide',
    excerpt: 'Your honeymoon should be as memorable as your wedding. Here\'s how to plan an unforgettable romantic escape without the stress.',
    category: 'Honeymoon Ideas',
    date: 'February 15, 2026',
    image: '/images/blog/blog-post-5.png',
  },
  {
    id: '6',
    title: 'Group Travel Made Easy: Tips for Planning Trips With Friends & Family',
    excerpt: 'Coordinating a group trip doesn\'t have to be chaotic. Here are our best tips for organizing memorable group vacations.',
    category: 'Travel Planning',
    date: 'February 8, 2026',
    image: '/images/blog/blog-post-6.png',
  },
];

export default function Blog() {
  return (
    <div className="pt-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="Blog & Travel Tips"
          title="Inspiration for Your Next Adventure"
          subtitle="Expert advice, destination guides, and insider tips from your travel advisor."
        />

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link to={`/blog/${posts[0].id}`} className="group block">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-card rounded-2xl border border-border/50 overflow-hidden">
              <div className="aspect-[16/10] md:aspect-auto">
                <img src={posts[0].image} alt={posts[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <span className="text-xs font-semibold text-secondary uppercase tracking-wider">{posts[0].category}</span>
                <h2 className="text-2xl font-serif font-bold mt-2 mb-3 group-hover:text-secondary transition-colors">{posts[0].title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">{posts[0].excerpt}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" /> {posts[0].date}
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(1).map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link to={`/blog/${post.id}`} className="group block bg-card rounded-2xl border border-border/50 overflow-hidden h-full">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-secondary uppercase tracking-wider">{post.category}</span>
                  <h3 className="text-lg font-semibold mt-2 mb-2 group-hover:text-secondary transition-colors leading-snug">{post.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" /> {post.date}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <CTABand
        headline="Inspired? Let's Plan Your Trip"
        subtext="Turn your travel dreams into reality. We'll handle everything."
      />
    </div>
  );
}