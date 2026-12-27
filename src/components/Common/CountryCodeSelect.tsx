import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

interface Country {
  name: { common: string };
  idd?: {
    root?: string;
    suffixes?: string[];
  };
}

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const CountryCodeSelect = ({ value, onChange }: Props) => {
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,idd")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch countries");
        return res.json();
      })
      .then((data: Country[]) => {
        const filtered = data
          .filter(
            (c) =>
              c.idd?.root && c.idd?.suffixes && c.idd.suffixes.length > 0
          )
          .sort((a, b) => a.name.common.localeCompare(b.name.common));

        setCountries(filtered);
      })
      .catch((err) => {
        console.error("Country fetch error:", err);
      });
  }, []);

  return (
    <div className="relative inline-flex items-center">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Country code"
        className="appearance-none bg-transparent text-[13px] font-normal tracking-[0.02em] text-luxury-ink w-[94px] py-2 pr-5 focus:outline-none cursor-pointer"
      >
        {!countries.length && <option value="+880">BAN (+880)</option>}

        {countries.map((country, idx) => {
          const code = `${country.idd!.root}${country.idd!.suffixes![0]}`;

          return (
            <option key={idx} value={code}>
              {country.name.common.slice(0, 3).toUpperCase()} ({code})
            </option>
          );
        })}
      </select>
      <ChevronDown
        className="w-3.5 h-3.5 text-luxury-muted absolute right-0 pointer-events-none"
        strokeWidth={1.3}
      />
    </div>
  );
};

export default CountryCodeSelect;
