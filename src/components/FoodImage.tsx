interface FoodImageProps {
  src?: string;
  alt: string;
}

export default function FoodImage({ src, alt }: FoodImageProps) {
  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="h-16 w-16 rounded-xl object-cover"
    />
  );
}
