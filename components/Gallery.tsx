import { Photo } from "@/types/nasa";

interface Props {
  photos: Photo[];
  search: string;
}

export default function Gallery({ photos, search }: Props) {
  const filtered = photos.filter(
    (p) =>
      p.rover.name.toLowerCase().includes(search.toLowerCase()) ||
      p.camera.full_name.toLowerCase().includes(search.toLowerCase())
  );

  if (filtered.length === 0) {
    return <p className="text-center py-6">Nenhuma imagem encontrada 🚀</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      {filtered.map((photo) => (
        <div
          key={photo.id}
          className="bg-black-200 rounded-lg shadow overflow-hidden"
        >
          <img
            src={photo.img_src}
            alt={photo.camera.full_name}
            className="w-full h-64 object-cover"
          />
          <div className="p-3 text-sm">
            <p>
              <strong>Rover:</strong> {photo.rover.name}
            </p>
            <p>
              <strong>Câmera:</strong> {photo.camera.full_name}
            </p>
            <p>
              <strong>Data:</strong> {photo.earth_date}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
