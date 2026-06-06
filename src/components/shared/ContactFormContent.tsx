import { useId, useState } from "react"
import { cn } from "../../lib/utils"
import { Button } from "../ui/Button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Textarea } from "../ui/textarea"
import { ExpandableScreenContent } from "../ui/expandable-screen"
import { contactRepository } from "../../infrastructure/container"

const formFieldClassName =
  "w-full border-2 border-ink bg-surface-card px-4 text-ink shadow-[4px_4px_0_0_#1A1A1A] placeholder:text-neutral-400 focus:outline-none focus:border-lime focus:ring-0 transition-all text-sm focus:shadow-[2px_2px_0_0_#1A1A1A] focus:translate-y-[2px] focus:translate-x-[2px]"

export function ContactFormContent() {
  const nameId = useId()
  const emailId = useId()
  const messageId = useId()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  
  const [emailTouched, setEmailTouched] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const MAX_CHARS = 1000
  const emailValid = email.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const isFormValid = name.trim() !== '' && email.trim() !== '' && emailValid && message.trim() !== '' && message.length <= MAX_CHARS

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!isFormValid) return
    setIsSubmitting(true)
    setErrorMsg('')
    
    const result = await contactRepository.submitContactMessage({ name, email, message })
    
    if (result.success) {
      setSuccess(true)
    } else {
      setErrorMsg(result.error || 'Something went wrong')
    }
    
    setIsSubmitting(false)
  }

  return (
    <ExpandableScreenContent 
      className="bg-surface-dark border-2 border-neutral-800"
      closeButtonClassName="text-white bg-neutral-800/50 hover:bg-neutral-700 border border-neutral-700 top-4 right-4 sm:top-6 sm:right-6"
    >
      <div className="relative z-10 flex flex-col lg:flex-row min-h-full w-full max-w-[1100px] mx-auto items-start lg:items-center py-16 px-6 sm:p-10 lg:p-16 gap-8 lg:gap-16">
        
        {/* Left side info */}
        <div className="flex-1 flex flex-col justify-center space-y-3 w-full">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white leading-none tracking-[-0.03em]">
            Contact Us
          </h2>
          <div className="pt-4">
            <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-neutral-500 mb-2">
              Direct Email
            </p>
            <a href="mailto:namojperiakumar@gmail.com" className="font-body text-white hover:text-lime transition-colors text-lg">
              namojperiakumar@gmail.com
            </a>
          </div>
        </div>

        {/* Right side form */}
        <div className="flex-1 w-full flex flex-col gap-8">
          <div className="bg-surface-ground p-8 sm:p-10 border-2 border-ink shadow-[8px_8px_0_0_#1A1A1A] rounded-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-3 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc4JyBoZWlnaHQ9JzgnPgo8cmVjdCB3aWR0aD0nNCcgaGVpZ2h0PSc0JyBmaWxsPScjMUExQTFBJyBmaWxsLW9wYWNpdHk9JzAuMScvPgo8L3N2Zz4=')]"></div>
          {success ? (
            <div className="flex flex-col items-center justify-center text-center space-y-5 py-16 relative z-10">
              <div className="w-20 h-20 rounded-full border-4 border-ink bg-lime flex items-center justify-center shadow-[4px_4px_0_0_#1A1A1A] relative z-10 transform -rotate-6 transition-transform hover:rotate-0">
                <svg className="w-10 h-10 text-ink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="relative z-10 flex flex-col items-center pt-2">
                <h3 className="text-4xl font-heading font-extrabold text-ink tracking-tight uppercase mb-3">Message Received</h3>
                <p className="text-neutral-600 font-body max-w-sm leading-relaxed text-sm">
                  Thank you for reaching out. A member of our team will get back to you within 24 hours.
                </p>
              </div>
            </div>
          ) : (
            <form className="space-y-6 sm:space-y-8" onSubmit={handleSubmit}>
              {errorMsg && (
                <div className="p-4 bg-red-500/10 border-2 border-red-500 shadow-[4px_4px_0_0_#EB3131] text-red-600 text-sm font-body font-bold">
                  {errorMsg}
                </div>
              )}
              <div>
                <Label htmlFor={nameId} className="block text-[11px] font-mono font-bold text-neutral-600 mb-2 tracking-[0.08em] uppercase">
                  FULL NAME *
                </Label>
                <Input 
                  type="text" 
                  id={nameId} 
                  name="name" 
                  required 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={cn(formFieldClassName, "h-12 py-3")} 
                />
              </div>
              <div>
                <Label htmlFor={emailId} className="block text-[11px] font-mono font-bold text-neutral-600 mb-2 tracking-[0.08em] uppercase flex justify-between">
                  <span>EMAIL *</span>
                  {emailTouched && !emailValid && <span className="text-red-500 lowercase normal-case tracking-normal">Invalid email address</span>}
                </Label>
                <Input 
                  type="email" 
                  id={emailId} 
                  name="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEmailTouched(true)}
                  className={cn(formFieldClassName, "h-12 py-3", emailTouched && !emailValid ? "border-red-500 shadow-[4px_4px_0_0_#EB3131] focus:border-red-500" : "")} 
                />
              </div>
              <div>
                <Label htmlFor={messageId} className="block text-[11px] font-mono font-bold text-neutral-600 mb-2 tracking-[0.08em] uppercase flex justify-between">
                  <span>HOW CAN WE HELP? *</span>
                  <span className={message.length > MAX_CHARS ? "text-red-500" : ""}>
                    {message.length} / {MAX_CHARS}
                  </span>
                </Label>
                <Textarea 
                  id={messageId} 
                  name="message" 
                  rows={5} 
                  required 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your project or research problem..." 
                  className={cn(formFieldClassName, "resize-none py-4", message.length > MAX_CHARS ? "border-red-500 shadow-[4px_4px_0_0_#EB3131] focus:border-red-500" : "")} 
                />
              </div>
              <Button 
                type="submit" 
                variant="lime" 
                size="lg" 
                className={cn("w-full justify-center transition-all shadow-[4px_4px_0_0_#1A1A1A] border-2 border-ink active:translate-y-[2px] active:translate-x-[2px] active:shadow-[2px_2px_0_0_#1A1A1A]", (!isFormValid || isSubmitting) ? "opacity-40 cursor-not-allowed grayscale shadow-none translate-y-[4px] translate-x-[4px]" : "")} 
                disabled={!isFormValid || isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          )}
          </div>

          <div className="space-y-4 sm:space-y-6 pt-2">
            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-lime/10 flex items-center justify-center">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <title>Response Time</title>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm sm:text-base font-body text-neutral-300 leading-[150%]">
                  24-hour response guaranteed. We review every proposal and enquiry carefully.
                </p>
              </div>
            </div>
            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-lime/10 flex items-center justify-center">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <title>Process</title>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.956 11.956 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="text-sm sm:text-base font-body text-neutral-300 leading-[150%]">
                  Engagements typically start with a scoping sprint to produce a detailed SOW.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </ExpandableScreenContent>
  )
}
