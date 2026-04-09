import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Compass } from 'lucide-react';

export default function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 bg-background">
      <div className="max-w-md text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary/10 flex items-center justify-center">
          <Compass className="w-10 h-10 text-secondary" />
        </div>
        <h1 className="text-6xl font-serif font-bold text-foreground mb-4">404</h1>
        <h2 className="text-xl font-semibold mb-3">Looks Like You're Off the Map</h2>
        <p className="text-muted-foreground mb-8">
          This page doesn't exist, but your dream vacation does. Let's get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/">
            <Button variant="outline" className="rounded-full px-6">
              Back to Home
            </Button>
          </Link>
          <Link to="/plan-my-trip">
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-6">
              Plan My Trip <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}