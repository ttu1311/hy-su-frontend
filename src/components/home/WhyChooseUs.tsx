import { BUSINESS } from '../../constants/business'
import { WHY_US } from '../../constants/whyUs'
import { SectionHeading } from '../ui/SectionHeading'

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-us-title" className="container-page py-14 md:py-20">
      <SectionHeading
        id="why-us-title"
        eyebrow={`Vì sao chọn ${BUSINESS.name}`}
        title="Chuẩn bị đám cưới nhẹ nhàng hơn"
        align="center"
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_US.map(({ icon: Icon, title, description }) => (
          <li
            key={title}
            className="border-line rounded-2xl border bg-white p-6 text-center shadow-sm"
          >
            <span className="bg-blush text-primary mx-auto inline-flex size-14 items-center justify-center rounded-full">
              <Icon className="size-7" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-xl font-semibold">{title}</h3>
            <p className="text-muted mt-2 text-sm leading-relaxed">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
