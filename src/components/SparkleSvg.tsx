/**
 * Estrela de quatro pontas desenhada (sem depender de fonte).
 * Usada nos ícones e no cartão OG gerados via ImageResponse/satori.
 */
export function Sparkle({ size, color = "#e8b857" }: { size: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path
        d="M50 2 C55 34 66 45 98 50 C66 55 55 66 50 98 C45 66 34 55 2 50 C34 45 45 34 50 2 Z"
        fill={color}
      />
    </svg>
  );
}
