// components/sections/jornada.tsx
import Timeline from "@/components/sections/timeline";

export default function Jornada() {
  return (
    <Timeline
      title="Como seu negócio cresce"
      periodLabel="Do zero ao topo"
      backgroundColor="#101319"
      textColor="#ffffff"
      mutedTextColor="#7A8CA9"
      activeColor="#FD0002"
      socialColor="#474F61"
      imageUrl="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80"
      imageAlt="Gestão de tráfego e redes sociais"
      duration={1.4}
    />
  );
}
