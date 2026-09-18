type SectionHeadingProps = {
  index: string
  label: string
  title: string
  accent?: string
  description?: string
  align?: 'left' | 'center'
}

const SectionHeading = ({ index, label, title, accent, description, align = 'left' }: SectionHeadingProps) => (
  <header className={`editorial-heading editorial-heading--${align}`}>
    <p><span>{index}</span> / {label}</p>
    <h2>{title}{accent && <> <em>{accent}</em></>}</h2>
    {description && <div className="editorial-heading__description">{description}</div>}
  </header>
)

export default SectionHeading
