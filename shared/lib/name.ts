/* 공개 화면용으로 첫 글자(성)만 남기고 가린다. "정민준" → "정**" */
export function maskName(name: string): string {
  const chars = Array.from(name.trim());
  if (chars.length <= 1) return chars.join("");
  return chars[0] + "*".repeat(chars.length - 1);
}
