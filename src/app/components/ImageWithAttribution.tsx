'use client'

import Image from 'next/image'

export default function ImageWithAttribution() {
  return (
    <div className="flex flex-col items-center">
      <div className="w-24 h-32 relative rounded-xl overflow-hidden shadow-md">
        <Image
          src="/images/blind-person-reading-home.jpg"
          alt="Blind person reading Braille at home"
          fill
          className="object-cover"
          sizes="96px"
          
        />
      </div>
      <a
        href="https://www.freepik.com/free-photo/blind-person-reading-home_22632830.htm"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-gray-500 mt-1 underline hover:text-blue-600 text-center"
      >
        Image by Freepik
      </a>
    </div>
  )
}
