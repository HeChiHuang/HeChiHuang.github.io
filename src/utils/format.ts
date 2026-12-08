// 日期统一按中文格式化，并固定用东八区，避免在 CI（UTC 机器）上差一天。
const fmt = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'Asia/Shanghai',
});

export function formatDate(date: Date): string {
  return fmt.format(date);
}

// 粗略估算阅读时长：中文按每分钟 350 字，英文按每分钟 200 词。
export function readingTime(text: string): number {
  const cjk = (text.match(/[\u4e00-\u9fa5]/g) ?? []).length;
  const words = (text.match(/[a-zA-Z]+/g) ?? []).length;
  return Math.max(1, Math.round(cjk / 350 + words / 200));
}
