import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <main>
        <div className="parent bg-blue-200 flex h-[70vh]">

          <div className="intro w-1/2 flex flex-col justify-center px-10 text-center">
            <h1 className="text-4xl font-bold">
              The Best URL Shortener in the Market
            </h1>
            <p className="mt-4 text-lg">
              We are the most straightforward way to shorten your URL
            </p>

            <div className="btn flex gap-2 justify-center mt-6 text-white">
              <Link href="/shorten">
                <button className='bg-blue-700 p-2 rounded cursor-pointer'>
                  Try Now
                </button>
              </Link>
              
              <Link href="https://github.com/">
                <button className='bg-blue-700 p-2 rounded cursor-pointer'>GitHub</button>
              </Link>
            </div>
          </div>



          <div className="relative h-full w-1/2">
            <Image
              src="/image.jpg"
              alt="Sample image"
              fill
              className="object-cover mix-blend-multiply"
            />
          </div>

        </div>
      </main>
    </>
  );
}
