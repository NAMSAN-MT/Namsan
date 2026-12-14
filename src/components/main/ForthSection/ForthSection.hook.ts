import { getMainNewsList } from '@Api/news.api';
import { NewsMin } from '@Interface/api.interface';
import { useEffect, useState } from 'react';
import useNavigate from '@Hooks/useNavigate';

const useForthSection = (initialNewsList?: Omit<NewsMin, 'date'>[]) => {
  // 빌드 시점 목록으로 먼저 그려 HTML에 포함시키고, 마운트 후 최신 목록으로 갱신한다.
  const [newsList, setNewsList] = useState<Omit<NewsMin, 'date'>[] | undefined>(
    initialNewsList,
  );

  const { handleNavigate } = useNavigate();

  const onCallMainNewsList = (limit = 3) => {
    getMainNewsList(limit).then(setNewsList).catch(console.error);
  };

  useEffect(() => {
    onCallMainNewsList(3);
  }, []);

  const handleNavigateTo = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    void handleNavigate('news');
  };

  return {
    handleNavigateTo,
    newsList,
    onCallMainNewsList,
  };
};

export default useForthSection;
