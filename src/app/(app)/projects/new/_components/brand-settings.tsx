interface BrandSettingsProps {
  accentColor: string;
  onAccentColorChange: (color: string) => void;
  font: string;
  onFontChange: (font: string) => void;
  tone: "professional" | "friendly" | "bold";
  onToneChange: (tone: "professional" | "friendly" | "bold") => void;
}

const colorOptions = [
  { value: "#2563eb", label: "Blue" },
  { value: "#7c3aed", label: "Purple" },
  { value: "#059669", label: "Green" },
  { value: "#dc2626", label: "Red" },
  { value: "#ea580c", label: "Orange" },
  { value: "#0891b2", label: "Cyan" },
];

const fontOptions = [
  { value: "inter", label: "Inter" },
  { value: "roboto", label: "Roboto" },
  { value: "poppins", label: "Poppins" },
  { value: "opensans", label: "Open Sans" },
  { value: "montserrat", label: "Montserrat" },
];

const toneOptions: { value: "professional" | "friendly" | "bold"; label: string }[] = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "bold", label: "Bold" },
];

export function BrandSettings({
  accentColor,
  onAccentColorChange,
  font,
  onFontChange,
  tone,
  onToneChange,
}: BrandSettingsProps) {
  return (
    <aside className="w-64 shrink-0 border-l border-[#e2e8f0] bg-white p-5">
      <h3 className="text-sm font-semibold text-[#1e293b]">Brand</h3>

      {/* Accent Color */}
      <div className="mt-5">
        <label className="text-xs font-medium text-[#64748b]">Accent color</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {colorOptions.map((color) => (
            <button
              key={color.value}
              onClick={() => onAccentColorChange(color.value)}
              className={`h-7 w-7 rounded-full transition-all ${
                accentColor === color.value
                  ? "ring-2 ring-[#2563eb] ring-offset-2"
                  : "hover:scale-110"
              }`}
              style={{ backgroundColor: color.value }}
              title={color.label}
            />
          ))}
        </div>
      </div>

      {/* Font */}
      <div className="mt-5">
        <label className="text-xs font-medium text-[#64748b]">Font</label>
        <select
          value={font}
          onChange={(e) => onFontChange(e.target.value)}
          className="mt-2 h-9 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-sm outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
        >
          {fontOptions.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      {/* Tone */}
      <div className="mt-5">
        <label className="text-xs font-medium text-[#64748b]">Tone</label>
        <div className="mt-2 space-y-2">
          {toneOptions.map((t) => (
            <label
              key={t.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-[#1e293b]"
            >
              <input
                type="radio"
                name="tone"
                value={t.value}
                checked={tone === t.value}
                onChange={() => onToneChange(t.value)}
                className="h-4 w-4 border-[#e2e8f0] text-[#2563eb] focus:ring-[#2563eb]"
              />
              {t.label}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
