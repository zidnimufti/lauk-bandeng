import { Container } from "../components/Container";
import DefaultLayout from "@/layouts/default";
import { Card, CardBody, CardHeader, Divider } from "@heroui/react";

export default function Penggunaan() {
  return (
    <DefaultLayout>
      <Container className="py-10 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Cara Penggunaan
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">
            Panduan langkah demi langkah untuk mendeteksi kesegaran ikan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Langkah 1 */}
          <Card className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-md">
            <CardHeader className="flex gap-3 pb-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-xl">
                1
              </div>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                Persiapan Foto
              </h2>
            </CardHeader>
            <Divider className="my-2 bg-gray-100 dark:bg-zinc-800"/>
            <CardBody>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Pastikan ikan berada di tempat dengan pencahayaan yang cukup. 
                <span className="font-bold block mt-2 text-indigo-600 dark:text-indigo-400">
                  Penting: Fokuskan kamera pada bagian sisik ikan!
                </span> 
                Sistem hanya mendeteksi tingkat kesegaran berdasarkan tekstur dan kondisi sisik, bukan dari mata ikan.
              </p>
            </CardBody>
          </Card>

          {/* Langkah 2 */}
          <Card className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-md">
            <CardHeader className="flex gap-3 pb-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-xl">
                2
              </div>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                Input Gambar
              </h2>
            </CardHeader>
            <Divider className="my-2 bg-gray-100 dark:bg-zinc-800"/>
            <CardBody>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                Buka halaman <strong>Prediksi Ikan</strong>, lalu klik area upload gambar.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                <li>
                  <strong>Pengguna HP/Mobile:</strong> Pilih opsi <span className="font-semibold text-blue-500">"Kamera"</span> pada menu yang muncul untuk memotret ikan secara langsung.
                </li>
                <li>
                  <strong>Pengguna PC/Laptop:</strong> Jendela file manager akan terbuka. Pilih file foto ikan yang sudah tersimpan di perangkat Anda.
                </li>
              </ul>
            </CardBody>
          </Card>

          {/* Langkah 3 */}
          <Card className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-md">
            <CardHeader className="flex gap-3 pb-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-xl">
                3
              </div>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                Analisis & Hasil
              </h2>
            </CardHeader>
            <Divider className="my-2 bg-gray-100 dark:bg-zinc-800"/>
            <CardBody>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Setelah gambar berhasil dimuat, isi kolom <strong>Lokasi Pasar / TPI</strong> tempat Anda berada. Kemudian klik tombol <span className="font-semibold">"Cek Sekarang"</span>. Sistem akan memproses gambar dan langsung menampilkan hasil prediksi apakah ikan tersebut tergolong <strong>Segar</strong> atau <strong>Busuk</strong>.
              </p>
            </CardBody>
          </Card>
        </div>

      </Container>
    </DefaultLayout>
  );
}