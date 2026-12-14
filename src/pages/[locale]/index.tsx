import Layout from '@Components/common/Layout';
import Loading from '@Components/common/Loading';
import SEO from '@Components/common/Seo/Seo';
import { organizationJsonLd } from '@Config/siteMetadata';
import { NewsMin } from '@Interface/api.interface';
import FifthSection from '@Components/main/FifthSection';
import SecondSection from '@Components/main/SecondSection';
import useResize from '@Hooks/useResize';
import dynamic from 'next/dynamic';
import * as React from 'react';
import { localePaths, localeProps } from '@I18n/getStaticProps';
import type { GetStaticProps } from 'next';

const FirstSection = dynamic(() => import('@Components/main/FirstSection'), {
  loading: () => <Loading height="500px" />,
});
const ThirdSection = dynamic(() => import('@Components/main/ThirdSection'), {
  loading: () => <Loading height="500px" />,
});
const ForthSection = dynamic(() => import('@Components/main/ForthSection'), {
  loading: () => <Loading height="500px" />,
});

interface Props {
  mainNewsList: Omit<NewsMin, 'date'>[];
}

const Main = ({ mainNewsList }: Props) => {
  const { isMobile, isTablet, isDesktop } = useResize();
  const [isTransparent, setIsTransparent] = React.useState(false);
  const eventBus = (isView: boolean) => {
    setIsTransparent(isView);
  };
  return (
    <>
      <SEO>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </SEO>
      <Layout route="main" isMobile={isMobile} isTransparent={isTransparent}>
        <FirstSection
          isMobile={isMobile}
          isDesktop={isDesktop}
          eventBus={eventBus}
        />
        <SecondSection isMobile={isMobile} />
        <ThirdSection isMobile={isMobile} isTablet={isTablet} />
        <ForthSection
          isMobile={isMobile}
          isTablet={isTablet}
          initialNewsList={mainNewsList}
        />
        <FifthSection isMobile={isMobile} />
      </Layout>
    </>
  );
};

export default Main;

export const getStaticPaths = localePaths;
// 최근 소식 3건을 빌드 시점에 HTML에 넣는다(검색 엔진이 스크립트 실행 없이 읽도록).
// 브라우저에서는 ForthSection이 최신 목록으로 다시 갱신한다.
export const getStaticProps: GetStaticProps = async context => {
  const { getAllNews } = await import('@Server/buildData');
  const { serialize } = await import('@Server/serialize');
  const { getTimestampToDate } = await import('../../utils/date');

  const mainNewsList = (await getAllNews()).slice(0, 3).map(n => ({
    documentId: String(n.documentId),
    title: n.title,
    summary: n.summary,
    agency: n.agency,
    newsType: n.newsType,
    order: n.order,
    dateYearMonth: getTimestampToDate(n.date).fullDate,
  }));

  const result = await localeProps({ mainNewsList })(context);
  return 'props' in result ? { props: serialize(result.props) } : result;
};
