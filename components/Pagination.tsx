interface Props {
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, onPageChange }: Props) {
  return (
    <div className="flex justify-center items-center space-x-4 py-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="px-3 text-black py-1 bg-gray-200 rounded disabled:opacity-50"
      >
        Anterior
      </button>
      <span>Página {currentPage}</span>
      <button
        onClick={() => onPageChange(currentPage + 1)}
        className="px-3 text-black py-1 bg-gray-200 rounded"
      >
        Próxima
      </button>
    </div>
  );
}
