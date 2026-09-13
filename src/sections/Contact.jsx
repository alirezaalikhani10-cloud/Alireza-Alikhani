import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_INFO = [
  {
    number: "01",
    label: "Email",
    value: "alireza.alikhani10@yahoo.com",
    href: `mailto:alireza.alikhani10@yahoo.com?subject=${encodeURIComponent(
      "Hello Alireza",
    )}&body=${encodeURIComponent(
      "Hi Alireza,\n\nI came across your portfolio and wanted to reach out.\n\n",
    )}`,
    external: false,
    cta: "Compose email",
  },
  {
    number: "02",
    label: "LinkedIn",
    value: "linkedin.com/in/alireza-alikhani",
    href: "https://www.linkedin.com/in/alireza-alikhani-285839216/",
  },
  {
    number: "03",
    label: "GitHub",
    value: "github.com/alirezaalikhani10-cloud",
    href: "https://github.com/alirezaalikhani10-cloud",
  },
];

function Contact() {
  return (
    <section
      id="contact"
      dir="rtl"
      data-contact-section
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
              id="contact-glow-soft"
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
            filter="url(#contact-glow-soft)"
          />
        </svg>

        {/* Glow */}
        <div
          data-contact-glow
          className="
            absolute
            right-[10%]
            top-[25%]
            h-65
            w-65
            rounded-full
            bg-white/2.5
            blur-[100px]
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
          data-contact-header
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
            Contact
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
            05 / 05
          </span>
        </div>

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
              06
            </div>

            <h2
              data-contact-title
              className="
                hidden md:block md:relative
                font-medium
                leading-tight
                tracking-[-0.04em]
                sm:text-7xl
              "
            >
              تماس
              <span className="text-white/20"> با من </span>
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
              اگه پروژه‌ای داری، دنبال همکاری هستی، یا فقط می‌خوای سلام کنی —
              خوشحال می‌شم پیامت رو بخونم.
            </p>
          </div>

          <div
            data-contact-list
            className="
              mt-4
              flex
              flex-col
              gap-2.5
              sm:mt-10
              sm:gap-4
            "
          >
            {CONTACT_INFO.map((item) => (
              <a
                key={item.number}
                href={item.href}
                data-contact-item
                className="
                  group
                  block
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
                  <span>{item.number}</span>

                  <span className="h-px w-4 bg-white/10" />

                  <span>{item.label}</span>
                </div>

                <p
                  dir="ltr"
                  className="
                    text-sm
                    font-medium
                    leading-5
                    text-white/85
                    transition-colors
                    duration-500
                    group-hover:text-white
                    sm:text-xl
                  "
                >
                  {item.value}
                </p>
              </a>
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
          <div data-contact-title-wrapper className="relative">
            <div
              data-contact-number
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
              06
            </div>

            <div className="relative max-w-2xl">
              <h2
                data-contact-title
                className="
                  text-[7.5rem]
                  font-medium
                  leading-[0.95]
                  tracking-[-0.06em]
                "
              >
                تماس
                <span className="text-white/20"> با من </span>
              </h2>

              <div
                data-contact-line
                className="
                  mt-9
                  h-px
                  w-24
                  bg-white/30
                "
              />

              <p
                data-contact-intro
                className="
                  mt-6
                  max-w-md
                  text-base
                  leading-8
                  text-white/40
                "
              >
                اگه پروژه‌ای داری، دنبال همکاری هستی، یا فقط می‌خوای سلام کنی —
                خوشحال می‌شم پیامت رو بخونم.
              </p>
            </div>
          </div>

          <div
            data-contact-list
            className="
              relative
              flex
              flex-col
            "
          >
            <div
              className="
                absolute
                right-1.75
                top-4
                bottom-4
                w-px
                bg-white/10
              "
            />

            {CONTACT_INFO.map((item) => (
              <a
                key={item.number}
                href={item.href}
                data-contact-item
                className="
                  group
                  relative
                  pb-10
                  pr-10
                  last:pb-0
                "
              >
                <div
                  className="
                    absolute
                    right-0
                    top-1
                    flex
                    h-3
                    w-3
                    translate-x-1.75
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/30
                    bg-[#080808]
                    transition-all
                    duration-500
                    group-hover:border-white/70
                    group-hover:bg-white
                  "
                >
                  <span
                    className="
                      h-1
                      w-1
                      rounded-full
                      bg-transparent
                      transition-all
                      duration-500
                      group-hover:bg-black
                    "
                  />
                </div>

                <div
                  dir="ltr"
                  className="
                    mb-3
                    flex
                    items-center
                    gap-3
                    text-[10px]
                    uppercase
                    tracking-[0.25em]
                    text-white/25
                  "
                >
                  <span>{item.number}</span>

                  <span className="h-px w-5 bg-white/10" />

                  <span>{item.label}</span>
                </div>

                <p
                  dir="ltr"
                  className="
                    text-3xl
                    font-medium
                    leading-8
                    text-white/85
                    transition-colors
                    duration-500
                    group-hover:text-white
                  "
                >
                  {item.value}
                </p>
              </a>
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
              flex
              items-center
              gap-2
              text-[8px]
              uppercase
              tracking-[0.2em]
              text-white/30
              sm:gap-3
              sm:text-[10px]
              sm:tracking-[0.3em]
            "
          >
            <span className="h-px w-5 bg-white/30 sm:w-8" />
            Available for work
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
            Let's build something together.
          </p>
        </div>
      </div>

      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          left-0
          h-14
          w-14
          border-r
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

export default Contact;
