import { 
  Card, 
  CardBody, 
  CardHeader, 
  Divider, 
  
  Chip 
} from "@heroui/react"; // Pastikan import sesuai versi library Anda (bisa juga @nextui-org/react)
import { AlertCircle,  FishSymbol } from "lucide-react"; // Ikon untuk visualisasi
import DefaultLayout from "@/layouts/default";


export default function AboutPage() {
  return (
    <DefaultLayout>
    <div className=" bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text bg-gradient-to-r text-black dark:text-gray-400 pb-2">
            Tentang
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Sistem Deteksi Kualitas & Kesegaran Ikan Bandeng
          </p>
        </div>

        {/* Main Content Card */}
        <Card className="w-full shadow-lg border-none">
          <CardHeader className="flex gap-3 px-6 pt-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <FishSymbol className="w-8 h-8 text-blue-600 dark:text-blue-300" />
            </div>
            <div className="flex flex-col">
              <p className="text-xl font-bold">Milkfish Freshness Detector</p>
              <p className="text-small text-default-500">Computer Vision & Deep Learning</p>
            </div>
          </CardHeader>
          <Divider />
          <CardBody className="px-6 py-6 text-gray-700 dark:text-gray-300 space-y-4">
            <p className="leading-relaxed justify-center">
              Website ini dikembangkan untuk menyelesaikan skripsi dan membantu menentukan tingkat kesegaran 
              ikan bandeng (<em>Chanos chanos</em>). Menggunakan 
              teknologi <strong>Convolutional Neural Network (CNN)</strong>, sistem ini menganalisis 
              fitur visual  sisik ikan untuk mengklasifikasikan kualitasnya.
            </p>
            
            <div className="flex flex-wrap gap-2 mt-4">
              <Chip color="primary" variant="flat">Deep Learning</Chip>
              <Chip color="secondary" variant="flat">MobileNetV3</Chip>
              <Chip color="success" variant="flat">Real-time Analysis</Chip>
              <Chip color="warning" variant="flat">Automation</Chip>
            </div>
          </CardBody>
        </Card>

        {/* Disclaimer Section (Penting) */}
        <Card className="w-full bg-warning-50 border border-warning-200 shadow-sm">
          <CardBody className="flex flex-row items-start gap-4 p-6">
            <div className="mt-1">
              <AlertCircle className="w-6 h-6 text-warning-600" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-warning-700">
                 Disclaimer
              </h3>
              <p className="text-sm text-warning-800 leading-relaxed">
                Hasil prediksi kesegaran yang ditampilkan oleh sistem ini dihasilkan oleh 
                kecerdasan buatan dan <strong>masih dalam tahap eksperimental (Beta)</strong>.
              </p>
              <ul className="list-disc list-inside text-sm text-warning-800 mt-2 space-y-1">
                <li>Sistem mungkin memiliki tingkat kesalahan (margin of error).</li>
                <li>Faktor pencahayaan dan kualitas kamera sangat mempengaruhi hasil.</li>
                <li>
                  <strong>Jangan jadikan hasil ini sebagai satu-satunya acuan.</strong> Harap tetap 
                  melakukan pengecekan manual (bau, tekstur, dan warna insang) sebelum mengonsumsi 
                  atau menjual produk.
                </li>
              </ul>
            </div>
          </CardBody>
        </Card>

        

      </div>
    </div>
    </DefaultLayout>
  );
}