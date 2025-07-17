import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { MinusSmallIcon, PlusSmallIcon } from '@heroicons/react/24/outline'

function FormattedAnswer({ text }) {
  // Split text into paragraphs
  const paragraphs = text.split('\n\n');
  
  return (
    <div className="space-y-16px">
      {paragraphs.map((paragraph, i) => {
        // Check if paragraph contains bullet points
        if (paragraph.includes('• ')) {
          const bullets = paragraph.split('\n');
          return (
            <ul key={i} className="list-none space-y-8px">
              {bullets.map((bullet, j) => (
                <li key={j} className="flex gap-8px">
                  <span className="text-rh-blue-300">{bullet.startsWith('• ') ? '•' : ''}</span>
                  <span>{bullet.replace('• ', '')}</span>
                </li>
              ))}
            </ul>
          );
        }
        // Regular paragraph
        return <p key={i}>{paragraph}</p>;
      })}
    </div>
  );
}

export default function FAQ({ title, faqs, className = "", variant = "light" }) {
  const styles = {
    light: {
      background: "bg-rh-neutral-100",
      title: "text-rh-blue-900",
      question: "text-rh-blue-900",
      answer: "text-rh-neutral-700",
      divider: "divide-rh-neutral-300",
      icon: "text-rh-blue-500"
    },
    dark: {
      background: "bg-rh-blue-900",
      title: "text-white",
      question: "text-white",
      answer: "text-rh-neutral-300",
      divider: "divide-rh-neutral-700",
      icon: "text-rh-blue-300"
    }
  }

  const currentStyle = styles[variant]

  return (
    <div className={`${currentStyle.background} ${className}`}>
      <div className="mx-auto max-w-7xl px-6 py-24px sm:py-32px lg:px-8 lg:py-48px">
        <div className="mx-auto max-w-4xl">
          <h2 className={`text-2xl font-semibold tracking-tight ${currentStyle.title} sm:text-3xl`}>{title}</h2>
          <dl className={`mt-16px divide-y ${currentStyle.divider}`}>
            {faqs.map((faq) => (
              <Disclosure key={faq.question} as="div" className="py-6 first:pt-0 last:pb-0">
                <dt>
                  <DisclosureButton className={`group flex w-full items-start justify-between text-left ${currentStyle.question}`}>
                    <span className="text-base font-semibold leading-7">{faq.question}</span>
                    <span className="ml-6 flex h-7 items-center">
                      <PlusSmallIcon 
                        aria-hidden="true" 
                        className={`h-6 w-6 group-data-[open]:hidden ${currentStyle.icon}`} 
                      />
                      <MinusSmallIcon 
                        aria-hidden="true" 
                        className={`h-6 w-6 group-[&:not([data-open])]:hidden ${currentStyle.icon}`} 
                      />
                    </span>
                  </DisclosureButton>
                </dt>
                <DisclosurePanel as="dd" className="mt-2 pr-12">
                  <div className={`text-base leading-7 ${currentStyle.answer}`}>
                    <FormattedAnswer text={faq.answer} />
                  </div>
                </DisclosurePanel>
              </Disclosure>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
} 