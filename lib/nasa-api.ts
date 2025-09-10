const API_KEY = process.env.NEXT_PUBLIC_NASA_KEY || "DEMO_KEY";

export async function fetchMarsPhotos(params: {
  rover: string;
  camera?: string;
  earth_date?: string;
  sol?: string;
  page?: number;
}) {
  const { rover, camera, earth_date, sol, page = 1 } = params;
  const query = new URLSearchParams({
    api_key: API_KEY,
    ...(camera ? { camera } : {}),
    ...(earth_date ? { earth_date } : {}),
    ...(sol ? { sol } : {}),
    page: String(page),
  });

  const res = await fetch(
    `https://api.nasa.gov/mars-photos/api/v1/rovers/${rover}/photos?${query}`
  );

  if (!res.ok) {
    throw new Error("Erro ao buscar fotos da NASA");
  }

  const data = await res.json();

  console.log(res);

  return data.photos;
}
