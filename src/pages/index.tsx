import { Container } from "../components/Container";
import DefaultLayout from "@/layouts/default";
import heroImg from "/images.jpeg"
import {Image} from "@heroui/react";


export default function IndexPage() {
  return (
    <DefaultLayout>
      <>
      <Container className="flex flex-wrap ">
        <div className="flex items-center w-full lg:w-1/2">
          <div className="max-w-2xl mb-8">
            <h1 className="text-4xl font-bold leading-snug tracking-tight text-gray-800 lg:text-4xl lg:leading-tight xl:text-5xl xl:leading-tight dark:text-white">
              Deteksi Kesegaran Ikan
            </h1>
            <p className="py-5 text-xl leading-normal text-gray-500 lg:text-xl xl:text-2xl dark:text-gray-300">
            "Kualitas Protein Anda <br>
            </br>&ensp;Tergantung Kesegaran Ikan Anda "
            </p>

            <div className="flex flex-col items-start space-y-3 sm:space-x-4 sm:space-y-0 sm:items-center sm:flex-row">
                <a
                  href="/penggunaan"
                  rel="noopener"
                  className="px-8 py-4 text-lg font-medium text-center text-white bg-blue-600 rounded-md "
                >
                  Cara penggunaan
                </a>
                
                <a
                  href="/prediksi-ikan"
                  rel="noopener"
                  className="px-8 py-4 text-lg font-medium text-center text-white bg-green-600 rounded-md "
                >
                  Mulai Coba Gratis
                </a>
              </div> 
          </div>
        </div>
        <div className="flex items-center justify-center w-full lg:w-1/2">
          <div className="">
            <Image
              src={heroImg}
              width="300"
              height="300"
              className={"object-cover"}
              alt="Hero Illustration"
              loading="eager"
            />
          </div>
        </div>
      </Container>
    </>
    </DefaultLayout>
  );
}