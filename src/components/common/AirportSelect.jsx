import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, MapPin, PlaneTakeoff, Search, X } from "lucide-react";
import airportsData from "../../data/airports.json";

export default function AirportSelect({
  value,
  onChange,
  airports = airportsData,
  icon = "takeoff",
  placeholder = "Search city, country or code...",
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const selectedAirport = useMemo(
    () => airports.find((a) => a.code === value),
    [airports, value]
  );

  const filteredAirports = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return airports.slice(0, 80);
    return airports
      .filter(
        (a) =>
          a.code.toLowerCase().includes(q) ||
          a.city.toLowerCase().includes(q) ||
          a.country.toLowerCase().includes(q) ||
          a.name.toLowerCase().includes(q) ||
          a.label.toLowerCase().includes(q)
      )
      .slice(0, 80);
  }, [airports, query]);

  const closeDropdown = () => {
    setOpen(false);
    setQuery("");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        closeDropdown();
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeDropdown();
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 10);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const IconComp = icon === "pin" ? MapPin : PlaneTakeoff;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          if (open) closeDropdown();
          else setOpen(true);
        }}
        className="w-full flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left focus:border-[#E6582A] focus:ring-2 focus:ring-orange-100 outline-none cursor-pointer transition"
      >
        <IconComp size={15} className="text-slate-400 mr-2 shrink-0" />
        <span className="flex-1 truncate text-xs sm:text-sm font-bold text-slate-900 pr-2">
          {selectedAirport ? selectedAirport.label : value || "Select Airport"}
        </span>
        <ChevronDown
          size={14}
          className={`text-slate-400 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute z-50 mt-1.5 w-full min-w-[260px] rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
          <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2 bg-slate-50">
            <Search size={14} className="text-slate-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent text-xs font-semibold text-slate-800 outline-none placeholder:text-slate-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <ul className="max-h-60 overflow-y-auto divide-y divide-slate-50">
            {filteredAirports.length === 0 ? (
              <li className="px-3.5 py-4 text-center text-xs text-slate-400">
                No matching international airport found.
              </li>
            ) : (
              filteredAirports.map((a) => {
                const isSelected = a.code === value;
                return (
                  <li key={a.code}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(a.code);
                        closeDropdown();
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs transition cursor-pointer ${
                        isSelected
                          ? "bg-orange-50 text-[#E6582A] font-bold"
                          : "hover:bg-slate-50 text-slate-800"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-bold">
                          {a.city}, {a.country}
                        </div>
                        <div className="truncate text-[10px] text-slate-400 font-medium">
                          {a.name}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-black ${
                          isSelected
                            ? "bg-[#E6582A] text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {a.code}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
