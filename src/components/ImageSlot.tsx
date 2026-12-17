// 이미지 자리. src 가 있으면 이미지를, 없으면 빈 칸과 라벨을 보여준다.
export default function ImageSlot({
  src,
  alt,
  label,
  ratio = "16 / 9",
}: {
  src?: string;
  alt: string;
  label: string;
  ratio?: string;
}) {
  return (
    <div className="image-slot" style={{ aspectRatio: ratio }}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <span className="image-slot-label">{label}</span>
      )}
    </div>
  );
}
