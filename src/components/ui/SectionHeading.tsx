interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
}

export function SectionHeading({ title, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-3xl font-bold text-primary md:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-lg text-neutral-700">{subtitle}</p>
      )}
      <div className={`mt-4 h-1 w-20 bg-accent ${centered ? 'mx-auto' : ''}`} />
    </div>
  )
}
