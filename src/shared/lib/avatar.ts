/**
 * 사진이 없을 때 쓰는 아바타 정보. DOM/CSS에 의존하지 않는 값만 돌려주므로
 * 나중에 React Native에서도 그대로 씀 (RN은 hsl 색 문자열을 지원, 그라데이션은 두 색으로 직접 그림).
 * 선수 목록·상세·대진 후보 등 여러 기능이 쓰므로 shared에 둠
 */
export function avatarOf(f: { id: number; name: string }) {
  // 같은 선수는 항상 같은 색이 되도록 id로 색상(hue)을 정함 (황금각으로 퍼뜨림)
  const hue = Math.round((f.id * 137.508) % 360)
  return {
    initial: Array.from(f.name.trim())[0] ?? '?',
    colors: [`hsl(${hue}, 65%, 52%)`, `hsl(${(hue + 40) % 360}, 70%, 36%)`] as const,
  }
}
