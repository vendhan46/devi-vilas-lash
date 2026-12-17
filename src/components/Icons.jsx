/* Simple, bold line icons drawn for this site so each service has a picture people recognise at a glance. */

const base = {
  width: 40,
  height: 40,
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const paths = {
  scissors: (
    <>
      <circle cx="13" cy="35" r="6" />
      <circle cx="35" cy="35" r="6" />
      <path d="M17.5 31 38 7M30.5 31 10 7" />
    </>
  ),
  comb: (
    <>
      <rect x="6" y="14" width="36" height="9" rx="3" />
      <path d="M10 23v13M15 23v13M20 23v13M25 23v13M30 23v13M35 23v13M39 23v9" />
    </>
  ),
  razor: (
    <>
      <rect x="8" y="8" width="32" height="11" rx="2.5" />
      <path d="M8 13.5h32" />
      <path d="M24 19v8" />
      <path d="M20.5 27h7l-1.5 14h-4z" />
    </>
  ),
  face: (
    <>
      <path d="M24 6c-8 0-13 6-13 14 0 10 6 19 13 19s13-9 13-19c0-8-5-14-13-14z" />
      <path d="M18.5 21h.01M29.5 21h.01M19 29c3 2.5 7 2.5 10 0" />
      <path d="M41 6v6M38 9h6M7 34v5M4.5 36.5h5" />
    </>
  ),
  sun: (
    <>
      <circle cx="24" cy="24" r="8" />
      <path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.5 10.5l3.5 3.5M34 34l3.5 3.5M37.5 10.5 34 14M14 34l-3.5 3.5" />
    </>
  ),
  brush: (
    <>
      <path d="M30 6 42 18 26 34 14 22z" />
      <path d="M14 22c-4 0-7 3-7 7 0 4-2 6-3 7 6 1 15 0 16-8" />
    </>
  ),
}

export default function ServiceIcon({ name, size = 40 }) {
  return (
    <svg {...base} width={size} height={size}>
      {paths[name]}
    </svg>
  )
}

export function WhatsAppIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3z" />
    </svg>
  )
}
