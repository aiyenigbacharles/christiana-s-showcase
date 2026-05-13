const PHONE = "2349042090139";
const MESSAGE = encodeURIComponent(
  "Hi Christiana, I came across your portfolio and would love to chat about a project."
);

export function WhatsAppFloat() {
  const href = `https://wa.me/${PHONE}?text=${MESSAGE}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 md:bottom-7 md:right-7 z-[55] inline-flex items-center justify-center"
    >
      {/* Glowing pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 blur-xl animate-pulse" />
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping" />
      {/* Solid button */}
      <span className="relative inline-flex items-center justify-center size-14 md:size-[60px] rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-110">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          className="size-7 md:size-8"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M24 4C13 4 4 13 4 24c0 3.6 1 7 2.7 10L4 44l10.3-2.7C17.1 43 20.5 44 24 44c11 0 20-9 20-20S35 4 24 4zm0 36c-3.1 0-6.1-.8-8.7-2.4l-.6-.4-6.1 1.6 1.6-5.9-.4-.6C8.8 30.1 8 27.1 8 24 8 15.2 15.2 8 24 8s16 7.2 16 16-7.2 16-16 16zm8.9-11.9c-.5-.2-2.8-1.4-3.2-1.5-.4-.2-.7-.2-1 .2-.3.4-1.2 1.5-1.5 1.9-.3.3-.5.4-1 .1-.5-.2-2-.7-3.8-2.3-1.4-1.3-2.4-2.8-2.6-3.3-.3-.5 0-.7.2-1 .2-.2.5-.5.7-.8.2-.3.3-.5.4-.8.1-.3 0-.6-.1-.8-.1-.2-1-2.5-1.4-3.4-.4-.9-.8-.8-1-.8h-.9c-.3 0-.8.1-1.2.6-.4.5-1.6 1.5-1.6 3.7s1.6 4.3 1.9 4.6c.2.3 3.2 4.9 7.8 6.8 1.1.5 1.9.8 2.6 1 1.1.3 2 .3 2.8.2.9-.1 2.8-1.1 3.1-2.2.4-1.1.4-2 .3-2.2-.1-.2-.4-.3-.9-.5z" />
        </svg>
      </span>
    </a>
  );
}