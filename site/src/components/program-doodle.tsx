export function ProgramDoodle() {
  return (
    <div className="relative mx-auto w-full max-w-sm drop-shadow-xl transition-transform hover:-translate-y-2 hover:rotate-1 duration-300">
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto text-git-cyan dark:text-git-cyan"
      >
        {/* Blob background */}
        <path
          d="M336.5 241.5C362.5 291 350.5 352 299 377C247.5 402 178 393.5 125 363.5C72 333.5 35.5 282 24 227C12.5 172 26 113.5 64.5 73.5C103 33.5 166.5 12 225.5 11C284.5 10 339 29.5 365 79.5C391 129.5 388.5 209.5 368 238.5C347.5 267.5 310.5 192 336.5 241.5Z"
          fill="currentColor"
          fillOpacity="0.1"
        />
        {/* Simple laptop/computer doodle */}
        <path
          d="M80 260 L320 260 L330 300 L70 300 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M110 260 L110 140 C110 120 125 100 150 100 L250 100 C275 100 290 120 290 140 L290 260 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Screen contents */}
        <path
          d="M140 140 L260 140 M140 170 L230 170 M140 200 L200 200"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Squiggles and accents around it */}
        <path
          d="M40 120 Q60 90 90 100"
          stroke="#FF5A8A"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M360 160 Q380 180 360 210"
          stroke="#B8F04A"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M310 80 Q330 60 350 80 T380 70"
          stroke="#FF8A3D"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
