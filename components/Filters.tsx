interface FiltersProps {
  rover: string;
  setRover: (r: string) => void;
  camera: string;
  setCamera: (c: string) => void;
  earthDate: string;
  setEarthDate: (d: string) => void;
  search: string;
  setSearch: (s: string) => void;
}

const ROVERS = ["Curiosity", "Opportunity", "Spirit"];
const CAMERAS = [
  { value: "", label: "Todas as câmeras" },
  { value: "FHAZ", label: "Front Hazard" },
  { value: "RHAZ", label: "Rear Hazard" },
  { value: "NAVCAM", label: "Navigation Camera" },
  { value: "MAST", label: "Mast Camera" },
  { value: "CHEMCAM", label: "Chemistry Camera" },
];

export default function Filters({
  rover,
  setRover,
  camera,
  setCamera,
  earthDate,
  setEarthDate,
  search,
  setSearch,
}: FiltersProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-black rounded-lg shadow">
      <select value={rover} onChange={(e) => setRover(e.target.value)}>
        {ROVERS.map((r) => (
          <option className="text-black" key={r} value={r.toLowerCase()}>
            {r}
          </option>
        ))}
      </select>

      <select value={camera} onChange={(e) => setCamera(e.target.value)}>
        {CAMERAS.map((c) => (
          <option className="text-black" key={c.value} value={c.value}>
            {c.label}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={earthDate}
        onChange={(e) => setEarthDate(e.target.value)}
        className="border rounded px-2 py-1"
      />

      <input
        type="text"
        placeholder="Buscar por Rover ou Câmera..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded px-2 py-1 flex-1"
      />
    </div>
  );
}
