import { useState } from 'react'
import { X } from 'lucide-react'

const WHATSAPP_NUMBER = '919629656695'
const WHATSAPP_MESSAGE = "Hi Jayakumar! I came across your portfolio and I'd like to connect."

export default function WhatsAppButton() {
  const [tooltip, setTooltip] = useState(false)

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip bubble */}
      {tooltip && (
        <div className="flex items-center gap-2 bg-white text-slate-800 text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-2xl whitespace-nowrap animate-fade-in">
          Chat on WhatsApp
          <button
            onClick={() => setTooltip(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors ml-1"
            aria-label="Close"
          >
            <X size={12} />
          </button>
        </div>
      )}

      {/* WhatsApp button */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onMouseEnter={() => setTooltip(true)}
        onMouseLeave={() => setTooltip(false)}
        className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 transition-all duration-300 hover:scale-110 hover:shadow-green-500/50 group"
        style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-green-400/30 animate-ping" />

        {/* WhatsApp SVG icon */}
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-white relative z-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.627 4.64 1.813 6.653L2.667 29.333l6.88-1.787A13.28 13.28 0 0 0 16.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667zm0 24.267a11.04 11.04 0 0 1-5.627-1.547l-.4-.24-4.08 1.067 1.093-3.973-.267-.413A10.987 10.987 0 0 1 5.04 16c0-6.053 4.92-10.973 10.96-10.973S26.96 9.947 26.96 16 22.053 26.934 16.004 26.934zm6.013-8.213c-.333-.16-1.947-.96-2.24-1.067-.307-.107-.52-.16-.747.16-.213.32-.84 1.067-1.04 1.28-.187.213-.387.24-.72.08-.333-.16-1.413-.52-2.693-1.653-.987-.88-1.653-1.973-1.853-2.307-.187-.333-.013-.507.147-.667.147-.147.333-.387.493-.573.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.747-1.8-1.027-2.467-.267-.64-.547-.547-.747-.56-.187-.013-.4-.013-.613-.013-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667s1.147 3.093 1.307 3.307c.16.213 2.253 3.44 5.467 4.827.76.333 1.36.533 1.827.68.76.24 1.453.213 2 .133.613-.093 1.947-.8 2.213-1.573.267-.773.267-1.44.187-1.573-.08-.133-.293-.213-.627-.373z" />
        </svg>
      </a>
    </div>
  )
}
