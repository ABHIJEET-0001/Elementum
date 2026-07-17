const SERVICES = [
  {
    label: 'Office of multiple interest content',
    title: 'Collaborative & partnership',
  },
  {
    label: 'The Hanger, US Air Force digital experiment',
    title: 'We share our thinking openly',
  },
  {
    label: 'Delta faucet content, social, digital',
    title: 'Piloting confident digital change',
  },
]

export default function Services() {
  return (
    <section id="services" className="services section-pad">
      <div className="wrap">
        <h2 className="services__heading">
          What we <span className="mark mark--mint">can</span> offer you!
        </h2>

        <ul className="services__list">
          {SERVICES.map((service) => (
            <li key={service.title} className="services__row">
              <span className="services__label">{service.label}</span>
              <span className="services__title">{service.title}</span>
              <span className="services__arrow" aria-hidden="true">
                &rarr;
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
