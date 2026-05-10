export type BlogPost = {
  id: string
  title: string
  excerpt: string
  author: string
  authorAvatar: string
  cover: string
  tag: string
  readingTime: number
  publishedAt: string
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Why skeleton screens beat spinners in 2026',
    excerpt:
      'Perceived performance is not the same as real performance. We dig into how skeleton UIs reduce bounce by 18% on first paint.',
    author: 'Iris Tanaka',
    authorAvatar: 'https://i.pravatar.cc/96?img=47',
    cover: 'https://picsum.photos/seed/skel-01/800/420',
    tag: 'Performance',
    readingTime: 6,
    publishedAt: '2 days ago',
  },
  {
    id: '2',
    title: 'From CLS nightmares to zero layout shift',
    excerpt:
      'A walkthrough of a real migration: pre-computed bone data, no measuring in the browser, no jank.',
    author: 'Mateus Alvares',
    authorAvatar: 'https://i.pravatar.cc/96?img=12',
    cover: 'https://picsum.photos/seed/skel-02/800/420',
    tag: 'Engineering',
    readingTime: 9,
    publishedAt: '5 days ago',
  },
  {
    id: '3',
    title: 'Designing skeletons your users do not notice',
    excerpt:
      'When a skeleton is right, it disappears into the rhythm of the page. Here is how we tuned animation speed.',
    author: 'Priya Shah',
    authorAvatar: 'https://i.pravatar.cc/96?img=32',
    cover: 'https://picsum.photos/seed/skel-03/800/420',
    tag: 'Design',
    readingTime: 4,
    publishedAt: '1 week ago',
  },
  {
    id: '4',
    title: 'Inside Boneyard: how the CLI snapshots your DOM',
    excerpt:
      'A short tour through the headless-browser pipeline that turns your real components into compact JSON bones.',
    author: 'Sven Larsson',
    authorAvatar: 'https://i.pravatar.cc/96?img=15',
    cover: 'https://picsum.photos/seed/skel-04/800/420',
    tag: 'Internals',
    readingTime: 11,
    publishedAt: '2 weeks ago',
  },
]

export type Stat = {
  id: string
  label: string
  value: string
  delta: string
  trend: 'up' | 'down'
}

export const stats: Stat[] = [
  { id: 'rev', label: 'Revenue', value: '$48,219', delta: '+12.4%', trend: 'up' },
  { id: 'ses', label: 'Sessions', value: '12,847', delta: '+3.1%', trend: 'up' },
  { id: 'conv', label: 'Conversion', value: '4.82%', delta: '-0.6%', trend: 'down' },
  { id: 'arpu', label: 'ARPU', value: '$3.75', delta: '+0.8%', trend: 'up' },
]

export type ChartPoint = { label: string; value: number }
export const chart: ChartPoint[] = [
  { label: 'Mon', value: 32 },
  { label: 'Tue', value: 48 },
  { label: 'Wed', value: 41 },
  { label: 'Thu', value: 67 },
  { label: 'Fri', value: 58 },
  { label: 'Sat', value: 72 },
  { label: 'Sun', value: 84 },
]

export type Order = {
  id: string
  customer: string
  email: string
  product: string
  amount: string
  status: 'paid' | 'pending' | 'refunded'
}

export const orders: Order[] = [
  { id: '#3041', customer: 'Ava Whitman', email: 'ava@piped.io', product: 'Pro Plan', amount: '$49.00', status: 'paid' },
  { id: '#3040', customer: 'Noah Vega', email: 'noah@kettlecorp.com', product: 'Team Plan', amount: '$199.00', status: 'paid' },
  { id: '#3039', customer: 'Leila Hassan', email: 'leila@nimbus.ai', product: 'Starter', amount: '$19.00', status: 'pending' },
  { id: '#3038', customer: 'Oscar Bright', email: 'oscar@plume.dev', product: 'Pro Plan', amount: '$49.00', status: 'refunded' },
  { id: '#3037', customer: 'Yui Sakamoto', email: 'yui@orbital.co', product: 'Team Plan', amount: '$199.00', status: 'paid' },
]
