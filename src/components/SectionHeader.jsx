import Reveal from './Reveal'

export default function SectionHeader({ title }) {
  return (
    <Reveal>
      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 mb-10">
        {title}
      </h2>
    </Reveal>
  )
}
