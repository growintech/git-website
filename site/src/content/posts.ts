export type Post = {
  slug: string
  title: string
  excerpt: string
  date: string
  readingTime: string
  tone: 'cyan' | 'blue' | 'amber' | 'rose' | 'lime' | 'lilac'
  author: string
  body: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'spring-2026-recap',
    title: 'Spring 2026 — a semester in eight moments',
    excerpt:
      'From the first <h1> to the last pull request, a scrapbook of what our classrooms looked like this spring.',
    date: '2026-04-12',
    readingTime: '4 min',
    tone: 'cyan',
    author: 'Grow in Tech team',
    body: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
    ],
  },
  {
    slug: 'why-we-pay-instructors',
    title: 'Why we pay our instructors €50/hour',
    excerpt:
      'Fair pay is not a perk. It is the policy that makes everything else possible — here is the thinking.',
    date: '2026-02-28',
    readingTime: '6 min',
    tone: 'amber',
    author: 'Chiara Vitaloni',
    body: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.',
      'Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.',
      'Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor.',
      'Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor. Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa.',
    ],
  },
  {
    slug: 'teaching-first-loops',
    title: 'Teaching your first `for` loop without scaring anyone',
    excerpt:
      'A Year-2 teaching note. Anchors, analogies, and the one question that unlocks it every single time.',
    date: '2026-01-18',
    readingTime: '5 min',
    tone: 'rose',
    author: 'Dario Sera',
    body: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut a ipsum ac ipsum hendrerit vestibulum. Nunc suscipit, lectus et porttitor pellentesque, lorem orci posuere sapien.',
      'Vivamus vel nulla eget eros elementum pellentesque. Quisque porta volutpat enim. Pellentesque tristique purus a augue fringilla gravida. Sed posuere, augue eu pellentesque varius.',
      'Aenean bibendum. Donec hendrerit tempor tellus. Donec pretium posuere tellus. Proin quam nisl, tincidunt et, mattis eget, convallis nec, purus.',
      'Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nulla posuere. Donec vitae dolor. Nullam tristique diam non turpis.',
    ],
  },
]

export function findPost(slug: string) {
  return POSTS.find((p) => p.slug === slug)
}
