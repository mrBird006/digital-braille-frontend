import Image from 'next/image';

export default function PrototypeImage() {
  return (
    <div className="flex flex-col items-center">
      <div className="w-24 h-32 relative rounded-xl overflow-hidden shadow-md bg-white">
        <Image
          src="/images/prototype.png"
          alt="Prototype"
          fill
          sizes="96px"
          className="object-cover"
          style={{
            objectFit: 'contain',
            objectPosition: 'center',
          }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-1 hover:text-blue-600 text-center"> Prototype Draft</p>
    </div>
  );
}

