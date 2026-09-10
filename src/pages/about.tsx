import { 
  Card, 
  CardBody, 
  CardHeader, 
  Divider, 
  Chip 
} from "@heroui/react";
import { FishSymbol } from "lucide-react";
import DefaultLayout from "@/layouts/default";

export default function AboutPage() {
  return (
    <DefaultLayout>
      <div className="py-8 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Header Section */}
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground pb-2">
              Tentang
            </h1>
            <p className="text-default-500 text-lg">
              Sistem Deteksi Kualitas & Kesegaran Ikan Bandeng
            </p>
          </div>

          {/* Main Content Card */}
          <Card className="w-full shadow-lg border-none">
            <CardHeader className="flex gap-3 px-6 pt-6">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                <FishSymbol className="w-8 h-8 text-blue-600 dark:text-blue-300" />
              </div>
              <div className="flex flex-col">
                <p className="text-xl font-bold">Milkfish Freshness Detector</p>
                <p className="text-small text-default-500">Computer Vision & Deep Learning</p>
              </div>
            </CardHeader>
            <Divider />
            <CardBody className="px-6 py-6 text-default-700 space-y-4">
              <p className="leading-relaxed">
                Website ini dikembangkan untuk menyelesaikan skripsi dan membantu menentukan tingkat kesegaran 
                ikan bandeng (<em>Chanos chanos</em>). Menggunakan 
                teknologi <strong>Convolutional Neural Network (CNN)</strong>, sistem ini menganalisis 
                fitur visual sisik ikan untuk mengklasifikasikan kualitasnya. 
              </p>
              <p className="text-sm text-warning-800 dark:text-warning-400 leading-relaxed">
                Hasil prediksi kesegaran yang ditampilkan oleh sistem ini dihasilkan oleh 
                kecerdasan buatan dan <strong>masih dalam tahap eksperimental (Beta)</strong>.
              </p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                <Chip color="primary" variant="flat">Deep Learning</Chip>
                <Chip color="secondary" variant="flat">Computer Vision</Chip>
              </div>
            </CardBody>
          </Card>

          {/* Card Pengembang */}
          <Card className="w-full shadow-lg border-none">
            <CardBody className="p-6">
              {/* Header Profile */}
              <div className="flex items-center gap-4 pb-4 border-b border-default-200 dark:border-default-100">
                <img 
                  src="./1700896597791.jpg" 
                  alt="Widla Muhammad Zidni Mufti" 
                  className="h-12 w-12 rounded-xl object-cover border border-blue-500/20"
                />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Widla Muhammad Zidni Mufti</h3>
                  <p className="text-sm text-default-500">Developer & Researcher</p>
                </div>
              </div>

              {/* Deskripsi Singkat */}
              <div className="mt-4 text-sm leading-relaxed text-default-600">
                <p>
                  Dikembangkan sebagai bagian dari penelitian tugas akhir / skripsi di bidang Computer Vision dan Deep Learning.
                </p>
              </div>

              {/* Social / Contact Links */}
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="https://github.com/zidnimufti/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-default-100 hover:bg-default-200 px-3 py-1.5 text-xs text-default-700 transition"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  GitHub
                </a>
                
                <a
                  href="mailto:zidnimufi@gmail.com"
                  className="inline-flex items-center gap-2 rounded-lg bg-default-100 hover:bg-default-200 px-3 py-1.5 text-xs text-default-700 transition"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Kontak
                </a>
              </div>
            </CardBody>
          </Card>

        </div>
      </div>
    </DefaultLayout>
  );
}