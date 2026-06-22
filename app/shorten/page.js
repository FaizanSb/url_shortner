'use client'
import React from 'react'
import { useState } from 'react'
import { toast } from 'react-toastify';
const page = () => {
  const [url, seturl] = useState('')
  const [short, setshort] = useState('')
  const [generated, setGenerated] = useState(false)

  const generate = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "url": url,
      "shortUrl": short
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {

        setGenerated(`${process.env.NEXT_PUBLIC_BASE_URL}/${short}`);
        console.log(result);
        if (!result.Error) {
          toast.success(result.message);
        } else {
          toast.error(result.message);

        }

        seturl('');
        setshort('');


      })
      .catch((error) => console.error(error));
  }

  return (
    <>
      <div
        className="
    parent
    bg-blue-200
    flex flex-col
    items-center
    justify-center
    gap-4
    px-4 sm:px-6
    py-6
    rounded-lg
    w-[95%]
    sm:w-[85%]
    md:w-[60%]
    lg:w-[40%]
    xl:w-[30%]
    mx-auto
    my-10
    min-h-[320px]
  "
      >
        <h1 className="font-bold text-2xl sm:text-3xl text-center">
          Generate Your Short URLs
        </h1>

        <input
          className="w-full bg-white rounded h-11 px-3 text-sm sm:text-base"
          type="text"
          placeholder="Enter your URL"
          value={url}
          onChange={(e) => seturl(e.target.value)}
        />

        <input
          className="w-full bg-white rounded h-11 px-3 text-sm sm:text-base"
          type="text"
          placeholder="Enter your preferred short URL"
          value={short}
          onChange={(e) => setshort(e.target.value)}
        />

        <button
          className={`rounded p-2 w-full font-bold transition
      ${url && short
              ? "bg-blue-700 hover:bg-blue-800 text-white"
              : "bg-gray-400 cursor-not-allowed text-gray-200"
            }`}
          onClick={generate}
          disabled={!url || !short}
        >
          Generate
        </button>

        {generated && (
          <div className="w-full bg-white rounded p-3 text-center break-all text-sm sm:text-base">
            Your shortened URL:
            <a
              href={generated}
              className="text-blue-600 underline ml-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              {generated}
            </a>
          </div>
        )}
      </div>

    </>
  )
}

export default page
