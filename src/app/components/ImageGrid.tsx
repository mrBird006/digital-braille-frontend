'use client';

import Image from 'next/image';

type Props = {
  images: [string, string, string];
};

export default function ImageGridS({ images }: Props) {
  return (
    <div className="w-full max-w-md mx-auto">
      {/* Contenedor principal con altura fija */}
      <div className="w-full h-80 flex flex-col gap-1">
        {/* Imagen superior - ocupa la mitad superior */}
        <div className="relative w-full h-1/2 overflow-hidden rounded-t-lg">
          <Image
            src={images[0]}
            alt="Image 1"
            width={400}
            height={160}
            className="w-full h-full object-contain bg-gray-100"
            priority
          />
        </div>

        {/* Contenedor inferior - las dos imágenes lado a lado */}
        <div className="flex w-full h-1/2 gap-1">
          <div className="relative w-1/2 h-full overflow-hidden rounded-bl-lg">
            <Image
              src={images[1]}
              alt="Image 2"
              width={200}
              height={160}
              className="w-full h-full object-contain bg-gray-100"
            />
          </div>
          
          <div className="relative w-1/2 h-full overflow-hidden rounded-br-lg">
            <Image
              src={images[2]}
              alt="Image 3"
              width={200}
              height={160}
              className="w-full h-full object-contain bg-gray-100"
            />
          </div>
        </div>
      </div>
    </div>
  );
}