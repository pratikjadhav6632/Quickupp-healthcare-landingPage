import { useState, useRef, useEffect } from "react";

function ChevronDownIcon({ open }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
        open ? "rotate-180 text-forest" : ""
      }`}
      aria-hidden="true"
    >
      <path d="M4 6L8 10L12 6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M3.5 8.5L6.5 11.5L12.5 5" />
    </svg>
  );
}

/**
 * Custom accessible select dropdown styled with Quickupp Softech theme tokens.
 */
export function CustomSelect({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  icon,
  required = false,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleSelect(optionValue) {
    onChange({ target: { name, value: optionValue } });
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative mt-1.5">
      {/* Hidden native input to preserve HTML5 required validation */}
      {required && (
        <input
          type="text"
          tabIndex={-1}
          required
          value={value}
          onChange={() => {}}
          aria-hidden="true"
          className="sr-only"
        />
      )}

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2.5 rounded-[7px] border bg-white px-3.5 py-2.5 text-left font-sans text-[13.5px] transition-colors cursor-pointer focus:outline-none ${
          open
            ? "border-forest ring-1 ring-forest/20"
            : "border-sage-muted/35 hover:border-sage-muted/70 focus-visible:border-forest"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {icon}
          <span
            className={`truncate ${
              selectedOption ? "text-ink" : "text-ink-muted/75"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDownIcon open={open} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-60 overflow-auto rounded-[8px] border border-sage-muted/35 bg-cream p-1.5 shadow-lg"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(option.value)}
                className={`flex items-center justify-between gap-2 rounded-[6px] px-3 py-2 font-sans text-[13.5px] transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-forest font-medium text-cream"
                    : "text-ink hover:bg-sage-tint hover:text-forest"
                }`}
              >
                <span className="truncate">{option.label}</span>
                {isSelected && <CheckIcon />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
