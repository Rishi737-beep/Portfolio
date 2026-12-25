import kaiImage from '../assets/kai-mascot.webp'

export function KaiMascot() {
  return (
    <figure className="relative mx-auto flex w-full max-w-[230px] flex-col items-center sm:max-w-[300px] md:mx-0 md:ml-auto md:max-w-[320px] lg:max-w-[440px] xl:max-w-[560px] [text-shadow:none]">
      {/* Static white speech bubble */}
      <figcaption className="relative z-10 mb-3 self-center rounded-2xl border-2 border-[#14161f] bg-white px-3.5 py-2.5 text-center text-[clamp(0.8rem,1vw,0.95rem)] font-semibold leading-snug text-[#14161f] shadow-[0_8px_24px_rgba(10,18,78,0.28)] sm:max-w-[240px] sm:px-4 sm:py-3 md:mb-2 md:self-start md:text-left lg:ml-4 lg:max-w-[285px] lg:px-5 lg:py-3.5">
        Hi! I&apos;m Kai. A little anime version of Rish!
        {/* Speech bubble pointer */}
        <span
          aria-hidden="true"
          className="absolute -bottom-[10px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#14161f] bg-white md:left-12 md:translate-x-0"
        />
      </figcaption>

      {/* Static Kai portrait with locked aspect ratio */}
      <div className="relative flex w-full flex-col items-center pt-2 pb-1 sm:pt-3 sm:pb-2">
        <div className="aspect-[900/895] w-full max-w-[54vh]">
          <img
            src={kaiImage}
            alt="Kai, an anime-style mascot illustration of Rish Solanki"
            width={900}
            height={895}
            loading="eager"
            decoding="async"
            className="block h-full w-full select-none object-contain drop-shadow-[0_14px_24px_rgba(10,18,78,0.32)]"
            draggable={false}
          />
        </div>

        {/* Subtle static shadow beneath Kai */}
        <div
          aria-hidden="true"
          className="mt-2 h-3.5 w-[72%] rounded-[100%] bg-[#0a124e]/45 blur-[6px] sm:mt-3 sm:h-4 sm:w-[76%] sm:blur-[7px]"
        />
      </div>
    </figure>
  )
}
