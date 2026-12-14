import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import { NextIntlClientProvider, type AbstractIntlMessages } from 'next-intl';
import GlobalStyle from '@Styles/GlobalStyles';
import { theme } from '@Styles/varialbes.style';
import { defaultLocale } from '@I18n/config';

export default function App({
  Component,
  pageProps,
}: AppProps<{ locale?: string; messages?: AbstractIntlMessages }>) {
  const router = useRouter();
  const locale = pageProps.locale ?? defaultLocale;
  const messages = pageProps.messages ?? {};

  // _document 의 <html lang> 은 첫 HTML 에만 적용된다. 클라이언트 라우팅으로
  // 로케일이 바뀌어도(KOR↔ENG) 문서 언어가 따라가도록 동기화한다.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Start every page at the top — on first load AND on each route change.
  // Skip when the URL carries a hash anchor (e.g. /work/C01/#S0201), which is a
  // deep-link to a section and should keep its scroll target.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      // stop the browser from restoring the previous scroll position on reload
      window.history.scrollRestoration = 'manual';
    }
    if (!window.location.hash) window.scrollTo(0, 0);

    const handleRouteChange = (url: string) => {
      if (!url.includes('#')) window.scrollTo(0, 0);
    };
    router.events.on('routeChangeComplete', handleRouteChange);
    return () => router.events.off('routeChangeComplete', handleRouteChange);
  }, [router]);

  return (
    <ThemeProvider theme={theme}>
      <NextIntlClientProvider
        locale={locale}
        messages={messages}
        timeZone="Asia/Seoul"
      >
        <GlobalStyle />
        <Component {...pageProps} />
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}
