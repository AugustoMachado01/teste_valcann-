"use client";

import { useEffect, useState } from "react";
import { fetchMarsPhotos } from "@/lib/nasa-api";
import { Photo } from "@/types/nasa";
import Filters from "@/components/Filters";
import Gallery from "@/components/Gallery";
import Pagination from "@/components/Pagination";
import Spinner from "@/components/Spinner";

export default function Home() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(false);

  const [rover, setRover] = useState("curiosity");
  const [camera, setCamera] = useState("");
  const [earthDate, setEarthDate] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadPhotos = async () => {
      setLoading(true);
      try {
        const data = await fetchMarsPhotos({
          rover,
          camera,
          earth_date: earthDate,
          page,
        });
        setPhotos(data);
      } catch (err) {
        console.error(err);
        setPhotos([]);
      } finally {
        setLoading(false);
      }
    };
    loadPhotos();
  }, [rover, camera, earthDate, page]);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center my-6">
        UniverseEx 🚀 - Exploração de Marte
      </h1>

      <Filters
        rover={rover}
        setRover={setRover}
        camera={camera}
        setCamera={setCamera}
        earthDate={earthDate}
        setEarthDate={setEarthDate}
        search={search}
        setSearch={setSearch}
      />

      {loading ? <Spinner /> : <Gallery photos={photos} search={search} />}

      <Pagination currentPage={page} onPageChange={setPage} />
    </div>
  );
}
