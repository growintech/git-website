import { useEffect } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const FUNNEL_DATA = {
  schools: {
    title: 'Host our program at your school',
    subtitle: 'Bring peer-to-peer tech education to your students without straining your budget or teachers.',
    benefits: [
      'Ready-to-use modern tech curriculum',
      'Taught by passionate university student mentors',
      'Minimal administrative overhead for the school',
      'Engaging, hands-on learning for high schoolers'
    ],
    cta: 'Contact us to partner',
    email: 'alberto.fava@growintech.it',
    tone: 'cyan'
  },
  universities: {
    title: 'Send student teachers to make an impact',
    subtitle: 'Give your university students real-world teaching and leadership experience while they study.',
    benefits: [
      'Valuable leadership and communication skills for students',
      'Real teaching experience in local high schools',
      'Networking with the tech education community',
      'Flexible commitment that fits around university schedules'
    ],
    cta: 'Discuss university partnerships',
    email: 'alberto.fava@growintech.it',
    tone: 'blue'
  },
  sponsors: {
    title: 'Fund a classroom, build the future',
    subtitle: 'Your sponsorship goes directly to funding materials and mentors. Measurable impact, no fluff.',
    benefits: [
      '100% transparent budgeting',
      'Directly support the next generation of tech talent',
      'Measurable, local community impact',
      'Empower both high schoolers and university mentors'
    ],
    cta: 'Become a sponsor',
    email: 'alberto.fava@growintech.it',
    tone: 'amber'
  },
  professionals: {
    title: 'Guest-teach and share your story',
    subtitle: 'Inspire students by sharing your tech career journey or running a single workshop.',
    benefits: [
      'Low time commitment (just one lesson is enough)',
      'Inspire the next generation of developers',
      'Give back to the local tech community',
      'Share real-world industry insights'
    ],
    cta: 'Sign up to guest-teach',
    email: 'alberto.fava@growintech.it',
    tone: 'rose'
  },
  donors: {
    title: 'Support our mission directly',
    subtitle: 'Every euro helps us provide high-quality peer-to-peer tech education.',
    benefits: [
      'Fund materials for classrooms',
      'Support the expansion to new schools',
      'Clear reporting on how your donation is used',
      'Directly impact youth tech literacy'
    ],
    cta: 'Make a donation',
    email: 'alberto.fava@growintech.it',
    tone: 'lime'
  }
} as const

type Door = keyof typeof FUNNEL_DATA

export function Funnel() {
  const { door } = useParams<{ door: string }>()
  const data = FUNNEL_DATA[door as Door]

  useEffect(() => {
    if (data) {
      document.title = `${data.title} — Grow in Tech`
    }
  }, [data])

  if (!data) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-32">
      <Link to="/#involved" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-12 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to options
      </Link>
      
      <Badge variant="outline" className={`mb-6 gap-2 rounded-full border-border bg-card/60 px-3 py-1 font-mono text-[11px] font-normal tracking-wider text-muted-foreground backdrop-blur chip-${data.tone}`}>
        {door?.toUpperCase()}
      </Badge>

      <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl mb-6">
        {data.title}
      </h1>
      
      <p className="text-xl text-muted-foreground mb-12 max-w-2xl">
        {data.subtitle}
      </p>

      <div className="grid md:grid-cols-2 gap-12 text-left">
        <div className="space-y-6">
          <h3 className="font-mono text-[13px] uppercase tracking-widest text-muted-foreground">What you gain</h3>
          <ul className="space-y-4">
            {data.benefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-git-cyan mt-0.5" />
                <span className="text-foreground/90">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm h-fit">
          <h3 className="text-2xl font-semibold mb-4">Ready to start?</h3>
          <p className="text-muted-foreground mb-8">
            Reach out to Alberto Fava to get the conversation started.
          </p>
          <Button asChild size="lg" className="w-full">
            <a href={`mailto:${data.email}?subject=${encodeURIComponent(data.title)}`}>
              {data.cta}
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
