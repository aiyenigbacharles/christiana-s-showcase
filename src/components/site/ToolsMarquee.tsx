const tools = [
  {
    name: "Figma",
    icon: (
      <svg viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-auto opacity-70">
        <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="currentColor"/>
        <path d="M9.5 57A9.5 9.5 0 0 0 19 47.5V38H9.5a9.5 9.5 0 0 0 0 19z" fill="currentColor"/>
        <path d="M9.5 28.5H19V9.5H9.5a9.5 9.5 0 0 0 0 19z" fill="currentColor" opacity="0.6"/>
        <path d="M9.5 9.5H19V0H9.5a9.5 9.5 0 0 0 0 9.5z" fill="currentColor" opacity="0.4"/>
        <path d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19z" fill="currentColor" opacity="0.8"/>
      </svg>
    ),
  },
  {
    name: "Framer",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-auto opacity-70">
        <path d="M8 8h32v16H24L8 8z" fill="currentColor"/>
        <path d="M8 24h16l16 16H8V24z" fill="currentColor" opacity="0.6"/>
        <path d="M24 40v-8l8 8H24z" fill="currentColor" opacity="0.35"/>
      </svg>
    ),
  },
  {
    name: "Zapier",
    icon: (
      <svg viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-auto opacity-70">
        <path d="M14.5 3L3 21h23L14.5 3z" fill="currentColor" opacity="0.3"/>
        <path d="M14.5 7l-7 10h14l-7-10z" fill="currentColor"/>
        <text x="30" y="18" fontFamily="system-ui, sans-serif" fontSize="16" fontWeight="600" fill="currentColor">zapier</text>
      </svg>
    ),
  },
  {
    name: "No-Code",
    icon: (
      <svg viewBox="0 0 100 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-auto opacity-70">
        <text x="0" y="18" fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="700" fill="currentColor" letterSpacing="-0.5">&lt;/no-code&gt;</text>
      </svg>
    ),
  },
  {
    name: "AI Workflows",
    icon: (
      <svg viewBox="0 0 120 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-auto opacity-70">
        <circle cx="7" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <circle cx="7" cy="12" r="2" fill="currentColor"/>
        <path d="M12 12h8M26 7l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="36" y="17" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="600" fill="currentColor">AI Workflows</text>
      </svg>
    ),
  },
  {
    name: "Product Design",
    icon: (
      <svg viewBox="0 0 140 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-auto opacity-70">
        <rect x="0" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M4 12h8M8 8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <text x="24" y="17" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="600" fill="currentColor">Product Design</text>
      </svg>
    ),
  },
  {
    name: "UX Research",
    icon: (
      <svg viewBox="0 0 130 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-auto opacity-70">
        <circle cx="9" cy="10" r="6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M14 15l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <text x="26" y="17" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="600" fill="currentColor">UX Research</text>
      </svg>
    ),
  },
  {
    name: "Virtual Assistance",
    icon: (
      <svg viewBox="0 0 155 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-auto opacity-70">
        <path d="M4 18c0-4 3-7 7-7s7 3 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        <circle cx="11" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <text x="26" y="17" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="600" fill="currentColor">Virtual Assistance</text>
      </svg>
    ),
  },
];

function Separator() {
  return (
    <span
      className="flex-shrink-0 mx-10 text-muted-foreground/30 text-xl select-none"
      aria-hidden="true"
    >
      /
    </span>
  );
}

export function ToolsMarquee() {
  const items = [...tools, ...tools];

  return (
    <section className="py-12 border-y border-border overflow-hidden">
      {/* Fade masks on left and right edges */}
      <div
        className="relative text-foreground/50"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div
          className="flex items-center animate-marquee hover:[animation-play-state:paused]"
          style={{ width: "max-content" }}
        >
          {items.map((tool, i) => (
            <span key={`${tool.name}-${i}`} className="flex items-center flex-shrink-0">
              <span className="flex items-center gap-3 whitespace-nowrap">
                {tool.icon}
                <span className="text-sm font-semibold tracking-wide text-muted-foreground/60 uppercase" style={{ letterSpacing: "0.08em" }}>
                  {tool.name}
                </span>
              </span>
              <Separator />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}