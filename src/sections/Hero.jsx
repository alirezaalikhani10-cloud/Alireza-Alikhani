const techStack = ["PostgreSQL", "Next.js", "GSAP", "Node.js", "JavaScript"];

function Hero() {
  return (
    <section
      id="hero"
      dir="ltr"
      data-hero-section
      className="
        relative
        flex
        min-h-screen
        h-dvh
        w-full
        items-center
        overflow-hidden
        bg-[#080808]
        text-white
      "
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                45deg,
                #ffffff 0,
                #ffffff 1px,
                transparent 1px,
                transparent 220px
              )
            `,
            opacity: 0.04,
          }}
        />

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <filter
              id="hero-glow-soft"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>

          <line
            x1="-200"
            y1="1100"
            x2="1000"
            y2="-100"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="1"
            filter="url(#hero-glow-soft)"
          />
        </svg>

        {/* Glow */}
        <div
          className="
            absolute
            right-[5%]
            top-[20%]
            h-65
            w-65
            rounded-full
            bg-white/2.5
            blur-[100px]
            sm:right-[10%]
            sm:h-100
            sm:w-100
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_center,transparent_0%,#080808_82%)]
          "
        />
      </div>

      <div
        className=" 
          relative
          z-10
          mx-auto
          flex
          min-h-screen
          w-full
          max-w-7xl
          flex-col
          justify-center
          px-6
          pt-5
          md:pt-24
          pb-24
          lg:px-10
        "
      >
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            right-6
            top-[20%]
            hidden
            h-[48%]
            w-50
            md:block
            lg:right-10
          "
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 35%, rgba(0,0,0,0.65) 60%, rgba(0,0,0,0.25) 80%, transparent 100%), linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 35%, rgba(0,0,0,0.65) 60%, rgba(0,0,0,0.25) 80%, transparent 100%), linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        >
          <img
            src="/Portrait.png"
            alt=""
            className="
              h-full
              w-full
              object-cover
              object-top
              opacity-90
              grayscale
              contrast-[1.05]
            "
          />
        </div>

        <div
          dir="ltr"
          data-hero-item
          className=" 
            mb-8
            flex
            w-fit
            items-center
            gap-3
            text-[10px]
            font-medium
            uppercase
            tracking-[0.25em]
            text-white/40
          "
        >
          <span className="h-px w-8 bg-white/30" />

          <span>Frontend Developer</span>

          <span className="text-white/20">/ 2026</span>
        </div>

        <div className="relative">
          <h1
            dir="ltr"
            data-hero-title
            className=" 
              w-full
              text-left
              text-[16vw]
              font-medium
              leading-[0.8]
              tracking-[-0.07em]
              sm:text-[13vw]
              md:text-[11vw]
              lg:text-[9vw]
            "
          >
            <span data-title-line className="block pb-3">
              Frontend &amp;
            </span>

            <span
              data-title-line
              className=" 
                block
                pl-[8%]
                text-white/20
              "
            >
              Geneticist
            </span>
          </h1>

          <div
            data-hero-number
            className=" 
              absolute
              left-0
              top-1/2
              hidden
              -translate-y-1/2
              text-[clamp(5rem,12vw,12rem)]
              font-light
              leading-none
              tracking-[-0.08em]
              text-white/2.5
              lg:block
            "
          >
            01
          </div>
        </div>

        <div
          className=" 
            mt-12
            grid
            gap-8
            md:grid-cols-2
            lg:mt-20
          "
        >
          <div
            data-hero-stack
            className=" 
              order-2
              flex
              flex-col
              justify-end
              md:order-1
            "
          >
            <div
              dir="ltr"
              className=" 
                mb-3
                text-[10px]
                uppercase
                tracking-[0.3em]
                text-white/30
              "
            >
              Currently exploring
            </div>

            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  data-tech
                  dir="ltr"
                  className=" 
                    rounded-full
                    border
                    border-white/10
                    bg-white/2
                    px-3
                    py-1.5
                    text-xs
                    text-white/50
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll */}
        <div
          data-scroll-indicator
          dir="ltr"
          className=" 
            absolute
            bottom-8
            left-6
            flex
            items-center
            gap-3
            text-[10px]
            uppercase
            tracking-[0.3em]
            text-white/30
            lg:left-10
          "
        >
          <span className="relative h-10 w-px overflow-hidden bg-white/10">
            <span className="absolute left-0 top-0 h-1/2 w-full bg-white/60" />
          </span>
          Scroll to explore
        </div>

        {/* Location */}
        <div
          data-hero-location
          dir="ltr"
          className=" 
            absolute
            bottom-8
            right-6
            hidden
            text-[10px]
            uppercase
            tracking-[0.3em]
            text-white/30
            sm:block
            lg:right-10
          "
        >
          IRAN / ESFAHAN
        </div>
      </div>
    </section>
  );
}

export default Hero;
