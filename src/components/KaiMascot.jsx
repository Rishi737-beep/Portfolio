import kaiImage from '../assets/kai-mascot.webp'

export function KaiMascot() {
  return (
    <figure className="relative mx-auto flex w-full max-w-[210px] flex-col items-center sm:max-w-[270px] md:mx-0 md:ml-auto md:max-w-[290px] lg:max-w-[380px] xl:max-w-[440px] [text-shadow:none]">
      {/* Static white speech bubble */}
      <figcaption className="relative z-10 mb-2.5 self-center rounded-2xl border-2 border-[#14161f] bg-white px-3.5 py-2 text-center text-[clamp(0.78rem,0.9vw,0.88rem)] font-semibold leading-snug text-[#14161f] shadow-[0_6px_18px_rgba(10,18,78,0.26)] sm:max-w-[235px] sm:px-4 sm:py-2.5 md:mb-2 md:self-start md:text-left lg:ml-3 lg:max-w-[255px]">
        Hi! I&apos;m Kai. A little anime version of Rish!
        {/* Speech bubble pointer */}
        <span
          aria-hidden="true"
          className="absolute -bottom-[9px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#14161f] bg-white md:left-11 md:translate-x-0"
        />
      </figcaption>

      {/* Static Kai portrait with locked aspect ratio */}
      <div className="relative flex w-full flex-col items-center pt-1.5 pb-1 sm:pt-2">
        <div className="aspect-[900/895] w-full max-w-[min(46vh,440px)]">
          <img
            src={kaiImage}
            alt="Kai, an anime-style mascot illustration of Rish Solanki"
            width={900}
            height={895}
            loading="eager"
            decoding="async"
            className="block h-full w-full select-none object-contain drop-shadow-[0_12px_20px_rgba(10,18,78,0.3)]"
            draggable={false}
          />
        </div>

        {/* Subtle static shadow beneath Kai */}
        <div
          aria-hidden="true"
          className="mt-2 h-3 w-[70%] rounded-[100%] bg-[#0a124e]/45 blur-[6px] sm:mt-2.5 sm:h-3.5 sm:w-[74%]"
        />
      </div>
    </figure>
  )
}
