interface LogoProps {
  className?: string
}

export function Logo({ className = 'h-7 w-7' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="6"
        fill="#000000"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <path
        d="M9.5 9.5H17.2C19.6 9.5 21 10.8 21 12.8C21 14.2 20.2 15.2 18.9 15.6C20.5 16 21.5 17.2 21.5 19C21.5 21.3 19.8 22.5 17.2 22.5H9.5V9.5ZM12.5 14.4H16.6C17.6 14.4 18.2 13.9 18.2 13.1C18.2 12.3 17.6 11.8 16.6 11.8H12.5V14.4ZM12.5 20.1H16.9C18 20.1 18.6 19.5 18.6 18.6C18.6 17.7 18 17.1 16.9 17.1H12.5V20.1Z"
        fill="currentColor"
      />
      <rect x="22.5" y="19.5" width="3" height="3" fill="currentColor" />
    </svg>
  )
}
