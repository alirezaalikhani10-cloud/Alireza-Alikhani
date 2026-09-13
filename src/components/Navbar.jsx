function Navbar({ sections, activeIndex, onNavigate }) {
  const active = sections[activeIndex];

  return (
    <nav className="fixed inset-x-0 bottom-0 md:bottom-auto md:top-0 z-50">
      <div className="hidden md:flex justify-center gap-8 py-4 backdrop-blur">
        {sections.map((section, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onNavigate(index)}
              aria-label={section.ariaLabel}
              className={`flex flex-col items-center gap-2 text-sm transition-colors duration-300 ${
                isActive ? "text-white" : "text-white/40 hover:text-white/70"
              }`}
            >
              {section.label}

              <span
                className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                  isActive ? "ember scale-100" : "scale-0 bg-white/0"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="flex md:hidden flex-col items-center gap-2 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur">
        <span className="text-xs text-white/70 transition-all duration-300">
          {active.label}
        </span>

        <div className="flex items-center gap-3">
          {sections.map((section, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onNavigate(index)}
                aria-label={section.ariaLabel}
                className="p-1 cursor-pointer"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive ? "ember h-2 w-2" : "h-1.5 w-1.5 bg-white/25"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
