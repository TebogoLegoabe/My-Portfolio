import Reveal from './Reveal'
import AnimatedCounter from './AnimatedCounter'
import SectionHeader from './SectionHeader'
import { stats } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="relative z-10 py-20 px-6 section-alt">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="// About" title="Who I Am" />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <Reveal delay={0.1}>
            <div className="text-slate-400 text-base leading-loose space-y-4">
              <p>
                I&apos;m an{' '}
                <span className="text-primary font-semibold">
                  Electrical &amp; Information Engineering
                </span>{' '}
                honours graduate from Wits University, working where software
                meets hardware. I started out testing mining-safety devices at{' '}
                <span className="text-primary font-semibold">Schauenburg Systems</span>{' '}
                and now lead a project on an NFC-based smart lock at{' '}
                <span className="text-primary font-semibold">Sedna Inc</span>.
              </p>
              <p>
                Engineering still shapes how I write software: understand the
                whole system, trust the evidence and debug patiently. Outside
                Sedna, I founded{' '}
                <span className="text-primary font-semibold">CodevMasters</span>,
                co-founded{' '}
                <span className="text-primary font-semibold">OneApplyHub</span>,
                and tutor engineering, maths and programming students.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="card-base text-center p-5">
                  <div className="text-3xl font-black text-gradient">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 tracking-wider uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
