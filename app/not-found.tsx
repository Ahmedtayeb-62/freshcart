import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Image
          src="/404.png"
          alt="Page Not Found"
          width={600}
          height={400}
          className="mx-auto"
          priority
        />
      </div>
    </div>
  );
}
