"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ArrowLeft, Clock, Eye } from "lucide-react";
import Link from "next/link";

const ARTICLES = [
  {
    id: 1,
    title: "Best Practices for Maize Farming in Uganda",
    excerpt: "Learn the essential techniques for maximizing maize yields in Ugandan climate conditions...",
    category: "Crops",
    readTime: "5 min",
    views: 1250,
    date: "Feb 10, 2026",
  },
  {
    id: 2,
    title: "Understanding Rainfall Patterns in East Africa",
    excerpt: "A comprehensive guide to seasonal rainfall and its impact on crop planning...",
    category: "Weather",
    readTime: "8 min",
    views: 890,
    date: "Feb 8, 2026",
  },
  {
    id: 3,
    title: "Organic Fertilizers for Sustainable Farming",
    excerpt: "Discover natural ways to enrich your soil and reduce dependency on chemical fertilizers...",
    category: "Soil",
    readTime: "6 min",
    views: 2100,
    date: "Feb 5, 2026",
  },
  {
    id: 4,
    title: "Coffee Growing in Uganda: A Complete Guide",
    excerpt: "From planting to harvesting, everything you need to know about coffee cultivation...",
    category: "Crops",
    readTime: "12 min",
    views: 3200,
    date: "Jan 28, 2026",
  },
  {
    id: 5,
    title: "Pest Management: Natural Solutions",
    excerpt: "Protect your crops from common pests using environmentally friendly methods...",
    category: "Pest Control",
    readTime: "7 min",
    views: 1800,
    date: "Jan 25, 2026",
  },
  {
    id: 6,
    title: "Water Conservation Techniques for Farmers",
    excerpt: "Practical tips for efficient water use during dry seasons...",
    category: "Water",
    readTime: "4 min",
    views: 950,
    date: "Jan 20, 2026",
  },
];

export default function ArticlesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <BookOpen className="h-8 w-8" />
          Farming Articles
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ARTICLES.map(article => (
          <Card key={article.id} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded">
                  {article.category}
                </span>
              </div>
              <CardTitle className="line-clamp-2">{article.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {article.excerpt}
              </p>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {article.readTime}
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {article.views}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
