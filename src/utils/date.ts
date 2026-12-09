import { Timestamp } from 'firebase/firestore';

// 뉴스 날짜는 KST 자정으로 저장된다(예: 12/03 → 2026-12-02T15:00:00Z).
// 빌드(CI, UTC)와 브라우저(KST)의 로컬 타임존이 달라 목록과 상세가 하루씩 어긋났으므로
// 실행 환경과 무관하게 항상 Asia/Seoul 기준으로 포맷한다.
const kstParts = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export const formatKstDate = (d: Date) => {
  const part = (type: string) =>
    kstParts.formatToParts(d).find(p => p.type === type)?.value ?? '';
  const [y, m, dd] = [part('year'), part('month'), part('day')];
  return {
    fullDate: `${y}.${m}.${dd}`,
    yearMoth: `${y}.${m}`,
    year: Number(y),
    month: Number(m),
    date: Number(dd),
  };
};

export const getTimestampToDate = (date: Timestamp) =>
  formatKstDate(date.toDate());
