import { useEffect, useState } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Spinner,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalFooter,
  Button,
  Chip,
} from "@heroui/react";
import { supabase } from "../config/supabase";

interface PredictionHistory {
  id: string;
  created_at: string;
  location: string;
  prediction: string;
  confidence: number;
  image_url: string;
}

export default function History() {
  const [data, setData] = useState<PredictionHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from("prediction_history")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && data) setData(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner label="Loading history..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center p-4">
      <h1 className="text-xl font-bold mb-4 mt-4">📜 Riwayat Prediksi</h1>

      <Table 
        aria-label="Prediction history" 
        className="w-full max-w-5xl text-center" // Tambah text-center global
        isStriped
      >
        <TableHeader>
          {/* ✅ PERBAIKAN: Tambahkan align="center" pada setiap header */}
          <TableColumn align="center" className="w-24 text-xs sm:text-sm">Tgl</TableColumn>
          <TableColumn align="center" className="hidden sm:table-cell">Lokasi</TableColumn>
          <TableColumn align="center" className="text-xs sm:text-sm">Hasil</TableColumn>
          <TableColumn align="center" className="text-xs sm:text-sm">Akurasi</TableColumn>
          <TableColumn align="center" className="text-xs sm:text-sm">Foto</TableColumn>
        </TableHeader>
        
        <TableBody emptyContent={"Belum ada data"}>
          {data.map((item) => (
            <TableRow key={item.id} className="border-b border-gray-100 dark:border-gray-800">
              
              {/* Kolom Tanggal: Center */}
              <TableCell>
                <div className="flex flex-col items-center justify-center text-[10px] sm:text-sm whitespace-normal leading-tight">
                    {new Date(item.created_at).toLocaleDateString("id-ID", {
                        day: 'numeric', month: 'numeric', year: '2-digit'
                    })}
                    <div className="text-gray-400">
                        {new Date(item.created_at).toLocaleTimeString("id-ID", {hour: '2-digit', minute:'2-digit'})}
                    </div>
                </div>
              </TableCell>

              {/* Kolom Lokasi: Center */}
              <TableCell className="hidden sm:table-cell text-center">
                {item.location}
              </TableCell>

              {/* Kolom Hasil: Center */}
              <TableCell>
                <div className="flex justify-center">
                    <span className={`text-[10px] sm:text-sm font-bold ${item.prediction === 'Segar' ? "text-green-600" : "text-red-600"}`}>
                    {item.prediction}
                    </span>
                </div>
              </TableCell>

              {/* Kolom Akurasi: Center */}
              <TableCell>
                {/* Gunakan items-center agar konten flex berada di tengah */}
                <div className="flex flex-col items-center justify-center">
                    {/* Tampilan HP */}
                    <span className="block sm:hidden text-[10px] font-medium">
                        {(item.confidence * 100).toFixed(0)}%
                    </span>
                    {/* Tampilan Desktop */}
                    <div className="hidden sm:block">
                        <Chip size="sm" variant="flat" color={item.confidence > 0.7 ? "success" : "warning"}>
                            {(item.confidence * 100).toFixed(1)}%
                        </Chip>
                    </div>
                </div>
              </TableCell>

              {/* Kolom Gambar: Center */}
              <TableCell>
                <div className="flex justify-center items-center">
                    <img
                    src={item.image_url}
                    alt="Ikan"
                    className="h-8 w-8 sm:h-12 sm:w-12 object-cover rounded cursor-pointer border border-gray-200 hover:scale-110 transition"
                    onClick={() => setSelectedImage(item.image_url)}
                    />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Modal
        isOpen={!!selectedImage}
        onOpenChange={() => setSelectedImage(null)}
        size="lg"
      >
        <ModalContent>
          <ModalHeader>Lihat Gambar</ModalHeader>
          <ModalBody className="flex justify-center items-center">
            {selectedImage && (
              <img
                src={selectedImage}
                alt="Selected"
                className="w-full rounded-lg"
              />
            )}
          </ModalBody>
          <ModalFooter>
            <Button color="danger" variant="light" onPress={() => setSelectedImage(null)}>
              Tutup
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}