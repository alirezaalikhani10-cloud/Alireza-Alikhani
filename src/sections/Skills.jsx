import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SKILL_GROUPS = [
  {
    number: "01",
    category: "Frontend",
    title: "رابط کاربری",
    skills: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind"],
  },
  {
    number: "02",
    category: "Motion",
    title: "موشن و تعامل",
    skills: ["GSAP", "ScrollTrigger", "Framer Motion"],
  },
  {
    number: "03",
    category: "Science",
    title: "پایه علمی",
    skills: ["Genetics", "Molecular Biology", "Data Analysis"],
  },
  {
    number: "04",
    category: "Tools",
    title: "ابزارها",
    skills: ["Git", "Vite", "Figma"],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      dir="rtl"
      data-skills-section
      className="
        relative
        flex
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
              id="skills-glow-soft"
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
            filter="url(#skills-glow-soft)"
          />
        </svg>

        <div
          data-skills-glow
          className="
            absolute
            left-[5%]
            top-[20%]
            h-65
            w-65
            rounded-full
            bg-white/2.5
            blur-[100px]
            sm:left-[10%]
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
          h-full
          w-full
          max-w-7xl
          flex-col
          justify-between
          px-5
          pt-4
          pb-20
          sm:px-6
          sm:py-8
          lg:px-10
          lg:pt-24
          lg:pb-10
        "
      >
        <div
          data-skills-header
          className="
            flex
            shrink-0
            items-center
            justify-between
            border-b
            border-white/10
            pb-2
            sm:pb-5
          "
        >
          <div
            dir="ltr"
            className="
              flex
              items-center
              gap-2
              text-[8px]
              uppercase
              tracking-[0.2em]
              text-white/30
              sm:gap-3
              sm:text-[10px]
              sm:tracking-[0.25em]
            "
          >
            <span className="h-px w-5 bg-white/30 sm:w-8" />
            Skills
          </div>

          <span
            dir="ltr"
            className="
              text-[8px]
              tracking-[0.2em]
              text-white/20
              sm:text-[10px]
            "
          >
            03 / 05
          </span>
        </div>

        {/* =================================================
            MOBILE CONTENT
        ================================================== */}

        <div
          className="
            flex
            min-h-0
            flex-1
            flex-col
            justify-center
            py-2
            sm:py-8
            lg:hidden
          "
        >
          {/* Title */}

          <div className="relative">
            <div
              className="
                absolute
                -top-4
                right-0
                select-none
                text-[5rem]
                font-light
                leading-none
                tracking-[-0.08em]
                text-white/2.5
                sm:-top-10
                sm:text-[10rem]
              "
            >
              04
            </div>

            <h2
              data-skills-title
              className="
                hidden md:block md:relative
                font-medium
                leading-tight
                tracking-[-0.04em]
                sm:text-7xl
              "
            >
              مهارت
              <span className="text-white/20"> ها </span>
            </h2>

            <div
              className="
                mt-2
                h-px
                w-12
                bg-white/30
                sm:mt-7
                sm:w-24
              "
            />

            <p
              className="
                mt-2
                max-w-md
                text-[11px]
                leading-5
                text-white/40
                sm:mt-5
                sm:text-sm
                sm:leading-7
              "
            >
              ترکیبی از ابزارهای فرانت‌اند، موشن دیزاین و پایه علمی ژنتیک که
              مسیر کاری من را شکل داده‌اند.
            </p>
          </div>

          {/* Skill Groups */}

          <div
            data-skills-list
            className="
              mt-4
              flex
              flex-col
              gap-2.5
              sm:mt-10
              sm:gap-4
            "
          >
            {SKILL_GROUPS.map((group) => (
              <article
                key={group.number}
                data-skills-item
                className="
                  group
                  rounded-sm
                  border
                  border-white/10
                  bg-white/1.5
                  p-3
                  transition-all
                  duration-500
                  hover:border-white/20
                  hover:bg-white/2.5
                  sm:p-5
                "
              >
                {/* Top */}

                <div
                  dir="ltr"
                  className="
                    mb-1
                    flex
                    items-center
                    gap-2
                    text-[8px]
                    uppercase
                    tracking-[0.25em]
                    text-white/25
                    sm:mb-3
                    sm:text-[9px]
                  "
                >
                  <span>{group.number}</span>

                  <span className="h-px w-4 bg-white/10" />

                  <span>{group.category}</span>
                </div>

                {/* Title */}

                <h3
                  className="
                    text-sm
                    font-medium
                    leading-5
                    text-white/85
                    sm:text-xl
                  "
                >
                  {group.title}
                </h3>

                {/* Skill chips */}

                <div
                  dir="ltr"
                  className="
                    mt-2
                    flex
                    flex-wrap
                    gap-1.5
                    sm:mt-3
                    sm:gap-2
                  "
                >
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="
                        rounded-full
                        border
                        border-white/10
                        bg-white/2
                        px-2
                        py-0.5
                        text-[9px]
                        text-white/50
                        sm:px-3
                        sm:py-1
                        sm:text-[11px]
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          className="
            hidden
            min-h-0
            flex-1
            items-center
            lg:grid
            lg:grid-cols-[0.8fr_1.2fr]
            lg:gap-24
          "
        >
          {/* LEFT */}

          <div data-skills-title-wrapper className="relative">
            <div
              data-skills-number
              dir="ltr"
              className="
                absolute
                -top-20
                right-0
                select-none
                text-[17rem]
                font-light
                leading-none
                tracking-[-0.08em]
                text-white/2.5
              "
            >
              03
            </div>

            <div className="relative max-w-2xl">
              <h2
                data-skills-title
                className="
                  text-[7.5rem]
                  font-medium
                  leading-[0.95]
                  tracking-[-0.06em]
                "
              >
                مهارت
                <span className="text-white/20"> ها </span>
              </h2>

              <div
                data-skills-line
                className="
                  mt-9
                  h-px
                  w-24
                  bg-white/30
                "
              />

              <p
                data-skills-intro
                className="
                  mt-6
                  max-w-md
                  text-base
                  leading-8
                  text-white/40
                "
              >
                ترکیبی از ابزارهای فرانت‌اند، موشن دیزاین و پایه علمی ژنتیک که
                مسیر کاری من را شکل داده‌اند.
              </p>
            </div>
          </div>

          {/* RIGHT — SKILL GRID */}

          <div
            data-skills-list
            className="
              relative
              grid
              grid-cols-1
              gap-x-12
              gap-y-10
              sm:grid-cols-2
            "
          >
            {SKILL_GROUPS.map((group) => (
              <article
                key={group.number}
                data-skills-item
                className="
                  group
                  relative
                  border-t
                  border-white/10
                  pt-6
                  transition-colors
                  duration-500
                  hover:border-white/25
                "
              >
                {/* Meta */}

                <div
                  dir="ltr"
                  className="
                    mb-4
                    flex
                    items-center
                    gap-3
                    text-[10px]
                    uppercase
                    tracking-[0.25em]
                    text-white/25
                  "
                >
                  <span>{group.number}</span>

                  <span className="h-px w-5 bg-white/10" />

                  <span>{group.category}</span>
                </div>

                <h3
                  className="
                    text-2xl
                    font-medium
                    leading-8
                    text-white/85
                    transition-colors
                    duration-500
                    group-hover:text-white
                  "
                >
                  {group.title}
                </h3>

                <div
                  dir="ltr"
                  className="
                    mt-5
                    flex
                    flex-wrap
                    gap-2
                  "
                >
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="
                        rounded-full
                        border
                        border-white/10
                        bg-white/2
                        px-3
                        py-1
                        text-[11px]
                        text-white/50
                        transition-colors
                        duration-300
                        hover:border-white/25
                        hover:text-white/80
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          className="
            flex
            shrink-0
            items-center
            justify-between
            border-t
            border-white/10
            pt-2
            sm:pt-5
          "
        >
          <div
            dir="ltr"
            className="
              text-[8px]
              uppercase
              tracking-[0.2em]
              text-white/30
              sm:text-[10px]
              sm:tracking-[0.3em]
            "
          >
            Technical stack
          </div>

          <p
            className="
              max-w-42.5
              text-left
              text-[9px]
              leading-4
              text-white/25
              sm:max-w-md
              sm:text-xs
              sm:leading-6
            "
          >
            Tools change. Curiosity doesn't.
          </p>
        </div>
      </div>

      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          right-0
          h-14
          w-14
          border-l
          border-t
          border-white/8
          sm:h-20
          sm:w-20
          lg:h-24
          lg:w-24
        "
      />
    </section>
  );
}

export default Skills;
