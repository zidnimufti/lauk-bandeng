import React, { useState, useRef, useEffect } from "react";
import * as tf from "@tensorflow/tfjs";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  useDisclosure,
} from "@heroui/react";
import { supabase } from "@/config/supabase";

// Tipe data untuk hasil prediksi
interface Prediction {
  label: string;
}

const INPUT_SIZE = 224;

export default function FishFreshnessClassifier() {
  const [model, setModel] = useState<tf.GraphModel | null>(null);
  const [imageURL, setImageURL] = useState<string | null>(null);
  const [result, setResult] = useState<Prediction | null>(null);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  // 1. Load Model
  useEffect(() => {
    const loadModel = async () => {
      try {
        console.log("Memuat model...");
        const loadedModel = await tf.loadGraphModel("/model/model.json");
        setModel(loadedModel);
        console.log("Model berhasil dimuat!");
      } catch (error) {
        console.error("Gagal memuat model:", error);
      }
    };
    loadModel();
  }, []);

  // 2. Handle Prediksi
  const handlePredict = async () => {
    if (!model || !imageURL || !location.trim() || !imageRef.current) {
      alert("Mohon upload gambar dan isi lokasi terlebih dahulu!");
      return;
    }

    setLoading(true);

    try {
      const imgElement = imageRef.current;
      const tensor = tf.tidy(() => {
        let t = tf.browser.fromPixels(imgElement);
        t = tf.image.resizeBilinear(t, [INPUT_SIZE, INPUT_SIZE]);

        // MobileNetV3 butuh nilai piksel mentah [0-255].
        // Jangan gunakan div() atau sub(). Cukup jadikan Float saja.
        return t.toFloat().expandDims(0);
      });

      const prediction = model.predict(tensor) as tf.Tensor;
      const data = await prediction.data();

      const probBusuk = data[0];
      const probSegar = data[1];

      console.log(`Probabilitas Busuk: ${(probBusuk * 100).toFixed(2)}%`);
      console.log(`Probabilitas Segar: ${(probSegar * 100).toFixed(2)}%`);

      const label = probSegar > probBusuk ? "Segar" : "Busuk";

      const finalResult = { label };
      setResult(finalResult);
      tf.dispose([tensor, prediction]);

      await uploadToSupabase(finalResult);
    } catch (err) {
      console.error("Error prediksi:", err);
      alert("Terjadi kesalahan saat prediksi.");
    } finally {
      setLoading(false);
    }
  };

  const uploadToSupabase = async (predictionData: Prediction) => {
    if (!imageURL) return;
    try {
      const response = await fetch(imageURL);
      const blob = await response.blob();
      const fileName = `${Date.now()}-${predictionData.label}.jpg`;

      const { error: uploadError } = await supabase.storage
        .from("predictions")
        .upload(fileName, blob, { contentType: "image/jpeg" });

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("predictions").getPublicUrl(fileName);

      await supabase.from("prediction_history").insert([
        {
          location: location.trim(),
          prediction: predictionData.label,
          image_url: publicUrl,
        },
      ]);
    } catch (error) {
      console.error("Gagal upload ke Supabase:", error);
    }
  };

  // Fungsi terpusat untuk memproses file dari input maupun drag-and-drop
  const processSelectedFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Mohon pilih atau tarik file gambar (JPG, PNG, WEBP).");
      return;
    }
    setImageURL(URL.createObjectURL(file));
    setResult(null);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
    e.target.value = "";
  };

  // Handler Drag and Drop untuk PC / Laptop
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  // Deteksi perangkat saat kotak upload diklik
  const handleUploadAreaClick = () => {
    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );

    if (isMobile) {
      onOpen(); // Smartphone: tampilkan popup pilihan Kamera / Galeri
    } else {
      fileInputRef.current?.click(); // PC / Laptop: langsung buka File Explorer
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-start bg-white dark:bg-black p-1 transition-colors">
      <Card className="max-w-md w-full p-6 shadow-xl bg-gray-300 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 transition-colors">
        <CardHeader className="flex flex-col items-center gap-2 pb-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Cek Kesegaran Ikan
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Model yang digunakan: MobileNetV3
          </p>
        </CardHeader>

        <CardBody className="space-y-6">
          <div
            className={`border-2 border-dashed rounded-xl h-64 flex items-center justify-center overflow-hidden cursor-pointer transition relative ${
              isDragging
                ? "border-blue-600 bg-blue-50 dark:bg-blue-950/30"
                : "border-gray-800 dark:border-gray-700 bg-white dark:bg-zinc-800 hover:border-blue-600"
            }`}
            onClick={handleUploadAreaClick}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {imageURL ? (
              <img
                ref={imageRef}
                src={imageURL}
                alt="Preview"
                className="h-full w-full object-contain pointer-events-none"
              />
            ) : (
              <div className="text-center text-gray-500 dark:text-gray-400 p-4 font-medium pointer-events-none">
                <p>
                  {isDragging
                    ? "Lepaskan foto ikan di sini..."
                    : "Klik area ini atau tarik foto ikan ke sini"}
                </p>
                <p className="text-xs mt-2 opacity-80">
                  (Pastikan foto fokus memperlihatkan detail tekstur area sisik,
                  bukan pada area mata)
                </p>
              </div>
            )}

            {/* Input tersembunyi untuk Kamera Belakang (Smartphone) */}
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleUpload}
            />

            {/* Input tersembunyi untuk Galeri (Smartphone) / File Explorer (PC) */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
            />
          </div>

          {/* Input Lokasi */}
          <Input
            label="Lokasi Pasar / TPI"
            placeholder="Contoh: Pasar Kranggot, Cilegon"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            isRequired
            className="w-full"
            classNames={{
              inputWrapper:
                "bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700",
              label: "text-gray-600 dark:text-gray-300",
              input: "text-gray-800 dark:text-white",
            }}
          />

          <Button
            color="primary"
            className="w-full font-bold text-lg"
            size="lg"
            onPress={handlePredict}
            isLoading={loading}
            isDisabled={!model || !imageURL || !location}
          >
            {loading ? "Menganalisis..." : "Cek Sekarang"}
          </Button>

          {/* Tampilan Hasil Tanpa Akurasi */}
          {result && (
            <div
              className={`p-5 rounded-xl border-l-4 shadow-sm transition-colors ${
                result.label === "Segar"
                  ? "bg-green-100 dark:bg-green-900/30 border-green-600 text-green-800 dark:text-green-300"
                  : "bg-red-100 dark:bg-red-900/30 border-red-600 text-red-800 dark:text-red-300"
              }`}
            >
              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-wider mb-1 opacity-80">
                  Hasil Analisis
                </p>
                <h2 className="text-4xl font-black">{result.label}</h2>
              </div>
            </div>
          )}

          <div className="text-center text-xs text-gray-400 mt-4">
            Status System: {model ? "Siap Digunakan ✅" : "Memuat Model... ⏳"}
          </div>
        </CardBody>
      </Card>

      {/* Modal Pilihan Sumber Gambar (Hanya terpanggil di Smartphone) */}
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement="bottom-center"
        size="sm"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Pilih Sumber Gambar
              </ModalHeader>
              <ModalBody className="pb-6 gap-3">
                <Button
                  color="primary"
                  size="lg"
                  className="w-full font-semibold"
                  onPress={() => {
                    cameraInputRef.current?.click();
                    onClose();
                  }}
                >
                  Ambil Foto (Kamera)
                </Button>
                <Button
                  variant="bordered"
                  size="lg"
                  className="w-full font-semibold"
                  onPress={() => {
                    fileInputRef.current?.click();
                    onClose();
                  }}
                >
                  Pilih dari Galeri / File
                </Button>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}