import clsx from 'clsx'
import { getInquiryStatusOption } from '../../constants/inquiryStatus'
import type { InquiryStatus } from '../../types'

export function InquiryStatusBadge({ status }: { status: InquiryStatus }) {
  const option = getInquiryStatusOption(status)
  return (
    <span
      className={clsx(
        'inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        option.badgeClass,
      )}
    >
      {option.label}
    </span>
  )
}
