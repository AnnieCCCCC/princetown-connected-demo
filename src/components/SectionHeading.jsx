function SectionHeading({ eyebrow, title, intro, align = 'left' }) {
  const centered = align === 'center'

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-5 text-base leading-7 text-ink-soft sm:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  )
}

export default SectionHeading
