export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  readTime: string;
}

export const blogs: BlogPost[] = [
  {
    id: "b1",
    title: "Sourcing Organic Cotton: Our Journey to Portugal",
    excerpt: "A detailed log of how we found our family-run mills in Braga, ensuring ethical living wages, regenerative farming support, and carbon-neutral cotton spinning.",
    date: "24. FEB",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800",
    readTime: "5 min read"
  },
  {
    id: "b2",
    title: "The Art of Slow Fashion: Care Guide for Cashmere",
    excerpt: "Discover our expert guidelines to wash, de-pill, and store your pure cashmere garments to prevent fiber degradation and make them last a lifetime.",
    date: "18. JAN",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800",
    readTime: "4 min read"
  },
  {
    id: "b3",
    title: "Why Vegetable Tanning Protects the Environment",
    excerpt: "Unpacking the chemistry of traditional Tuscan leather tanning. We discuss why natural tree bark extracts and slow pits beat heavy chemical metal processing.",
    date: "05. DEC",
    image: "https://images.unsplash.com/photo-1524295988897-b13b5e4198c6?q=80&w=800",
    readTime: "7 min read"
  }
];
