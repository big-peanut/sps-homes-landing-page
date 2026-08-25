import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'motion/react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { CONFIGURATIONS } from '../lib/data'
import { MagneticButton } from './MagneticButton'

const schema = z.object({
  name: z.string().min(2, 'Please share your full name'),
  phone: z
    .string()
    .min(10, 'Enter a valid phone number')
    .max(15, 'Enter a valid phone number'),
  email: z.string().email('Enter a valid email address'),
  configuration: z.string().min(1, 'Select a configuration'),
  message: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

interface LeadFormProps {
  interest?: string
  compact?: boolean
}

export function LeadForm({ interest, compact = false }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { configuration: '' },
  })

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 1400))
    setSubmitted(true)
    reset()
  }

  const inputClasses =
    'peer w-full border-b border-ink-900/20 bg-transparent px-0 py-3 text-sm text-ink-950 placeholder-transparent outline-none transition-colors focus:border-gold-500 dark:border-ivory-50/25 dark:text-ivory-50'

  const labelClasses =
    'pointer-events-none absolute left-0 top-3 text-sm text-ink-400 transition-all duration-200 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-gold-600 peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-xs dark:text-ink-200 dark:peer-focus:text-gold-400'

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center gap-4 py-16 text-center"
      >
        <CheckCircle2 className="text-gold-500" size={48} strokeWidth={1.25} />
        <p className="font-display text-2xl text-ink-950 dark:text-ivory-50">
          Thank you for your interest
        </p>
        <p className="max-w-xs text-sm text-ink-400 dark:text-ink-200">
          A private advisor from SPS Homes will reach out to you within one
          business day.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          data-cursor="hover"
          className="mt-2 text-xs tracking-[0.2em] text-gold-600 uppercase underline-offset-4 hover:underline dark:text-gold-400"
        >
          Submit another enquiry
        </button>
      </motion.div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`grid gap-x-6 gap-y-7 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}
    >
      {interest && (
        <div className="sm:col-span-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 px-4 py-1.5 text-[11px] tracking-[0.2em] text-gold-600 uppercase dark:text-gold-400">
            Enquiring about: {interest}
          </span>
        </div>
      )}

      <div className="relative">
        <input
          {...register('name')}
          id="lead-name"
          placeholder="Full Name"
          className={inputClasses}
        />
        <label htmlFor="lead-name" className={labelClasses}>
          Full Name
        </label>
        {errors.name && (
          <p className="mt-1.5 text-xs text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="relative">
        <input
          {...register('phone')}
          id="lead-phone"
          placeholder="Phone Number"
          className={inputClasses}
        />
        <label htmlFor="lead-phone" className={labelClasses}>
          Phone Number
        </label>
        {errors.phone && (
          <p className="mt-1.5 text-xs text-red-500">{errors.phone.message}</p>
        )}
      </div>

      <div className="relative sm:col-span-2">
        <input
          {...register('email')}
          id="lead-email"
          placeholder="Email Address"
          className={inputClasses}
        />
        <label htmlFor="lead-email" className={labelClasses}>
          Email Address
        </label>
        {errors.email && (
          <p className="mt-1.5 text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="relative sm:col-span-2">
        <select
          {...register('configuration')}
          id="lead-config"
          defaultValue=""
          className="w-full appearance-none border-b border-ink-900/20 bg-transparent bg-[url('data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%3E%3Cpath%20d%3D%22M1%201l5%205%205-5%22%20stroke%3D%22%23c2a15a%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[right_0.25rem_center] bg-no-repeat px-0 py-3 text-sm text-ink-950 outline-none transition-colors focus:border-gold-500 dark:border-ivory-50/25 dark:text-ivory-50"
        >
          <option value="" disabled>
            Preferred Configuration
          </option>
          {CONFIGURATIONS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.configuration && (
          <p className="mt-1.5 text-xs text-red-500">
            {errors.configuration.message}
          </p>
        )}
      </div>

      <div className="relative sm:col-span-2">
        <textarea
          {...register('message')}
          id="lead-message"
          placeholder="Your Message (optional)"
          rows={2}
          className={`${inputClasses} resize-none`}
        />
        <label htmlFor="lead-message" className={labelClasses}>
          Your Message (optional)
        </label>
      </div>

      <div className="sm:col-span-2">
        <MagneticButton
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={16} /> Sending
            </>
          ) : (
            'Request a Private Consultation'
          )}
        </MagneticButton>
        <p className="mt-4 text-[11px] leading-relaxed text-ink-400 dark:text-ink-200">
          By submitting, you consent to be contacted by SPS Homes and
          Developers LLP regarding this enquiry. We never share your
          information with third parties.
        </p>
      </div>
    </form>
  )
}
