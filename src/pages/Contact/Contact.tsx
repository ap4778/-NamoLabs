import {
  ExpandableScreen,
  ExpandableScreenTrigger,
} from "../../components/ui/expandable-screen"
import { ContactFormContent } from "../../components/shared/ContactFormContent"
import { Button } from "../../components/ui/Button"
import SEOHead from "../../components/shared/SEOHead"

export default function Contact() {

  return (
    <div className="pt-24 min-h-screen bg-canvas flex flex-col items-center justify-center">
      <SEOHead
        title="Contact Namo Labs"
        description="Get in touch with Namo Labs. Propose a research collaboration, discuss a custom engineering engagement, or reach out for general enquiries. 24-hour callback guaranteed."
        canonicalPath="/contact"
      />
      <ExpandableScreen layoutId="contact-card" triggerRadius="100px" contentRadius="24px">
        {/* Trigger State */}
        <div className="relative flex flex-col items-center gap-4 sm:gap-6 text-center px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-[90%] tracking-[-0.03em] text-ink max-w-2xl">
            Let's Talk
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-body leading-[160%] text-neutral-600 max-w-2xl px-4">
            Whether you want to propose a research collaboration or discuss a custom engineering project, we'd love to hear from you.
          </p>
          <ExpandableScreenTrigger>
            <Button variant="lime" size="lg" className="rounded-full mt-4">
              Get in Touch
            </Button>
          </ExpandableScreenTrigger>
        </div>

        <ContactFormContent />
      </ExpandableScreen>
    </div>
  )
}
