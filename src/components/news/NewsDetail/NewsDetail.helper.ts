import { formatKstDate } from '../../../utils/date';

export const convertDateStr = (date: any) => {
  const { yearMoth, fullDate } = formatKstDate(new Date(String(date)));
  return { yearMoth, fullDate };
};
