import { Hero } from '@/components/hero'
import { Stats } from '@/components/stats'
import { Program } from '@/components/program'
import { Values } from '@/components/values'
import { Involved } from '@/components/involved'
import { Contact } from '@/components/contact'
import { Separator } from '@/components/ui/separator'

export function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Separator className="mx-auto my-4 max-w-6xl bg-border/70" />
      <Program />
      <Separator className="mx-auto my-4 max-w-6xl bg-border/70" />
      <Values />
      <Separator className="mx-auto my-4 max-w-6xl bg-border/70" />
      <Involved />
      <Contact />
    </>
  )
}
