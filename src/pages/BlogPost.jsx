// src/pages/BlogPost.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SEOHead from '@/components/shared/SEOHead';

/**
 * @typedef {Object} BlogPostRecord
 * @property {string} title
 * @property {string} category
 * @property {string} date
 * @property {string} image
 * @property {string} excerpt
 * @property {string} content
 */

/** @type {Record<string, BlogPostRecord>} */
const blogPosts = {
  '1': {
    title: 'Why Working With a Travel Advisor Still Matters',
    category: 'Travel Planning',
    date: '04/01/2026',
    image: '/images/blog/blog-1.jpg',
    excerpt:
      'Online booking tools are everywhere, but expert planning, supplier relationships, and real support still make a major difference.',
    content: `Planning a trip should feel exciting, not overwhelming.

Between comparing destinations, weighing resort options, checking cruise itineraries, and trying to understand what is actually included, it is easy to lose hours and still feel unsure.

That is where a travel advisor adds value.

A good advisor helps narrow the field quickly, match the trip to your real goals, and flag the details that matter before they become expensive mistakes. That includes things like travel seasons, room categories, transfer logistics, passport timing, and supplier policies.

Just as important, you have an advocate before, during, and after the trip.

When plans shift, flights move, or a supplier issue comes up, you are not stuck navigating it alone. You have someone who already knows your booking and can help you sort it out.

In many cases, that support comes at no extra cost to you because advisors are compensated by suppliers.

The result is simple: less guesswork, better fit, and a smoother trip from the start.`,
  },
  '2': {
    title: 'How to Choose the Right Caribbean All-Inclusive',
    category: 'Caribbean',
    date: '04/01/2026',
    image: '/images/blog/blog-2.jpg',
    excerpt:
      'Not every all-inclusive is built the same. The best fit depends on your budget, group makeup, and travel style.',
    content: `Choosing the right all-inclusive is less about picking the prettiest photo and more about finding the right match.

Some resorts are built for couples looking for a quiet, elevated experience. Others are better for families, multi-generational groups, or travelers who want nonstop activity.

Before you book, think through a few basics.

First, who is traveling? A honeymoon has very different needs than a family trip or group getaway.

Second, what matters most? Food quality, beach quality, swim-up rooms, nightlife, kid-friendly amenities, and transfer times can all change the experience in a big way.

Third, what is your real budget? The lowest headline rate is not always the best value if it means weaker dining, a less convenient location, or extra fees later.

The best resort is the one that matches the kind of trip you actually want to take.`,
  },
  '3': {
    title: 'Cruise vs. Resort: Which Vacation Style Fits You?',
    category: 'Cruises',
    date: '04/01/2026',
    image: '/images/blog/blog-3.jpg',
    excerpt:
      'Both can be great. The right answer depends on whether you want variety, simplicity, exploration, or a single home base.',
    content: `Cruises and all-inclusive resorts both offer strong value, but they create very different experiences.

A cruise is ideal if you like variety. You get multiple ports, built-in entertainment, and a structured rhythm without repacking every day.

A resort is ideal if you want to settle in. You pick one beautiful place, unpack once, and enjoy a slower pace with more beach or pool time.

Cruises often work well for travelers who want to sample destinations, while resorts work well for travelers who want to sink into one destination and relax.

There is no universal winner.

The better question is this: do you want motion and variety, or a single home base with more downtime?

Once that is clear, the best choice usually becomes obvious.`,
  },
  '4': {
    title: 'What to Know Before Planning Group Travel',
    category: 'Group Travel',
    date: '04/01/2026',
    image: '/images/blog/blog-4.jpg',
    excerpt:
      'Group trips can be incredible, but they work best when planning starts early and expectations are clear from the beginning.',
    content: `Group travel succeeds when the logistics are simple for the guests and organized behind the scenes.

The biggest mistakes usually come from unclear timelines, inconsistent communication, or trying to make every decision by committee.

Start with the non-negotiables.

Lock in approximate dates, trip type, budget comfort zone, and who is actually attending. From there, room blocks, cabins, payment schedules, and shared activities become much easier to manage.

It also helps to have one point of coordination so the group is not chasing details across a dozen text threads.

Good planning reduces friction, protects the organizer from unnecessary stress, and gives the group a much better experience overall.`,
  },
  '5': {
    title: 'Honeymoon Planning Tips for a Smoother Trip',
    category: 'Honeymoons',
    date: '04/01/2026',
    image: '/images/blog/blog-5.jpg',
    excerpt:
      'Your honeymoon should feel personal and easy. The best plans balance romance, budget, pace, and practical timing.',
    content: `A honeymoon is not just another vacation. It should reflect the couple, not a generic template.

Some couples want full relaxation. Others want adventure, nightlife, or a mix of both. The best itinerary starts with that honest conversation.

It is also smart to think through practical details early: passport status, blackout dates, weather, travel time, and how much structure you want each day.

Another common mistake is waiting too long. The best rooms, best flight options, and best pricing windows often reward earlier planning.

A smoother honeymoon usually comes down to one thing: intentional choices made early enough to give you strong options.`,
  },
  '6': {
    title: 'When to Start Planning Your Next Vacation',
    category: 'Travel Planning',
    date: '04/01/2026',
    image: '/images/blog/blog-6.jpg',
    excerpt:
      'Earlier planning usually means better selection, better pricing visibility, and less last-minute stress.',
    content: `A good rule is to start earlier than you think you need to.

For cruises, peak-season trips, and popular resorts, six to twelve months out is often ideal. That gives you better access to preferred dates, better cabin or room categories, and more time to make thoughtful decisions.

That said, shorter timelines can still work.

The key is knowing whether you are optimizing for maximum choice or simply finding the best available option within a tighter window.

Early planning usually creates more leverage. It gives you time to compare, adjust, and book with confidence rather than urgency.

That alone can improve both the trip and the planning experience.`,
  },
};

/**
 * @param {string} content
 * @returns {string[]}
 */
function splitParagraphs(content) {
  return content
    .split('\n\n')
    .map((part) => part.trim())
    .filter(Boolean);
}

export default function BlogPost() {
  const { id = '' } = useParams();
  const post = blogPosts[id];

  if (!post) {
    return (
      <div className="min-h-screen pt-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-serif font-bold mb-4">Post Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The article you are looking for could not be found.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center justify-center rounded-full bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 h-10 text-sm font-medium transition-colors"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const paragraphs = splitParagraphs(post.content);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={`${post.title} | D&L Travel Adventures`}
        description={post.excerpt}
        canonical={`/blog/${id}`}
      />

      <article className="pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center text-sm font-medium text-secondary hover:underline mb-8"
          >
            ← Back to Blog
          </Link>

          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 text-sm mb-4">
              <span className="inline-flex items-center rounded-full bg-secondary/10 text-secondary px-3 py-1 font-medium">
                {post.category}
              </span>
              <span className="text-muted-foreground">{post.date}</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-4">
              {post.title}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {post.excerpt}
            </p>
          </div>

          <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-border/50 bg-muted mb-10">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-neutral max-w-none">
            <div className="space-y-6 text-base leading-8 text-foreground">
              {paragraphs.map((line, i) => (
                <p key={`${id}-paragraph-${i}`}>{line}</p>
              ))}
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-border/50">
            <div className="rounded-2xl bg-card border border-border/50 p-6 md:p-8">
              <h2 className="text-2xl font-serif font-bold mb-3">
                Ready to plan your next trip?
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Get expert help choosing the right destination, resort, cruise, or itinerary for your style and budget.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/plan-my-trip"
                  className="inline-flex items-center justify-center rounded-full bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 h-10 text-sm font-medium transition-colors"
                >
                  Plan My Trip
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-input bg-background hover:bg-accent hover:text-accent-foreground px-6 h-10 text-sm font-medium transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}