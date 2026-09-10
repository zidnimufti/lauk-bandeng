import React, { useState, useRef, useEffect } from "react";
import * as tf from "@tensorflow/tfjs";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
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
  
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  // 1. Load Model
  useEffect(() => {
    const loadModel = async () => {
      try {
        console.log("Memuat model...");
        const loadedModel = await tf.loadGraphModel('/model/model.json');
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
        
        // PERBAIKAN: MobileNetV3 butuh nilai piksel mentah [0-255]. 
        // Jangan gunakan div() atau sub(). Cukup jadikan Float saja.
        return t.toFloat().expandDims(0);
      });

      const prediction = model.predict(tensor) as tf.Tensor;
      const data = await prediction.data();
      
      const probBusuk = data[0]; 
      const probSegar = data[1]; 
      
      // TAMBAHAN: Cek nilai asli di Console Browser untuk memastikan model tidak 'buta'
      console.log(`Probabilitas Busuk: ${(probBusuk * 100).toFixed(2)}%`);
      console.log(`Probabilitas Segar: ${(probSegar * 100).toFixed(2)}%`);
      
      let label = "";

      if (probSegar > probBusuk) {
        label = "Segar";
      } else {
        label = "Busuk";
      }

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

      const { data: { publicUrl } } = supabase.storage
        .from("predictions")
        .getPublicUrl(fileName);

      // confidence dihapus dari payload insert database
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

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        setImageURL(URL.createObjectURL(file));
        setResult(null); 
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-start bg-white dark:bg-black p-1 transition-colors">
      <Card className="max-w-md w-full p-6 shadow-xl bg-gray-300 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 transition-colors">
        
        <CardHeader className="flex flex-col items-center gap-2 pb-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Cek Kesegaran Ikan</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Model yang digunakan: MobileNetV3</p>
        </CardHeader>

        <CardBody className="space-y-6">
          <div 
            className="border-2 border-dashed border-gray-800 dark:border-gray-800 rounded-xl h-64 flex items-center justify-center bg-white dark:bg-zinc-800 overflow-hidden cursor-pointer hover:border-blue-600 transition relative"
            onClick={() => fileInputRef.current?.click()}
          >
            {imageURL ? (
              <img
                ref={imageRef}
                src={imageURL}
                alt="Preview"
                className="h-full w-full object-contain"
              />
            ) : (
              <div className="text-center text-gray-500 dark:text-gray-400 p-4 font-medium">
                <p>Klik area ini untuk mengambil / upload foto ikan</p>
                <p className="text-xs mt-2 opacity-80">(Pastikan foto fokus memperlihatkan detail tekstur area sisik, bukan pada area mata)</p>
              </div>
            )}
            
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
                inputWrapper: "bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700",
                label: "text-gray-600 dark:text-gray-300",
                input: "text-gray-800 dark:text-white",
            }}
          />

          <Button
            color="primary"
            className="w-full font-bold text-lg"
            size="lg"
            onClick={handlePredict}
            isLoading={loading}
            isDisabled={!model || !imageURL || !location}
          >
            {loading ? "Menganalisis..." : "Cek Sekarang"}
          </Button>

          {/* Tampilan Hasil Tanpa Akurasi */}
          {result && (
            <div className={`p-5 rounded-xl border-l-4 shadow-sm transition-colors ${
                result.label === 'Segar' 
                ? 'bg-green-100 dark:bg-green-900/30 border-green-600 text-green-800 dark:text-green-300' 
                : 'bg-red-100 dark:bg-red-900/30 border-red-600 text-red-800 dark:text-red-300'
            }`}>
              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-wider mb-1 opacity-80">Hasil Analisis</p>
                <h2 className="text-4xl font-black">
                  {result.label}
                </h2>
              </div>
            </div>
          )}

          <div className="text-center text-xs text-gray-400 mt-4">
            Status System: {model ? "Siap Digunakan ✅" : "Memuat Model... ⏳"}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}