import Head from 'next/head';
import { useRouter } from 'next/router';
import React from 'react';
import { siteMetadata } from '@Config/siteMetadata';
import { locales } from '@I18n/config';
import { ISeoProps } from './Seo.interface';

const LOCALE_PREFIX = new RegExp(`^/(${locales.join('|')})(?=/|$)`);

// asPath is the resolved URL even while prerendering SSG pages (e.g. /ko/news/abc).
// trailingSlash: true → every exported URL ends with '/'.
const toPath = (asPath: string) => {
  const path = asPath.split(/[?#]/)[0];
  return path.endsWith('/') ? path : `${path}/`;
};

const SEO = (props: ISeoProps) => {
  const { asPath, query } = useRouter();
  const {
    title: defaultTitle,
    description: defaultDescription,
    ogTitle: defaultOgTitle,
    ogDescription: defaultOgDescription,
    keywords: defaultKeywords,
    favicon,
    siteUrl,
    ogImage,
  } = siteMetadata;

  const path = toPath(asPath);
  const canonical = `${siteUrl}${path}`;
  const localeLess = path.replace(LOCALE_PREFIX, '');
  const isLocalized = localeLess !== path;
  const ogLocale = query.locale === 'en' ? 'en_US' : 'ko_KR';

  const seo = {
    title: props.title ?? defaultTitle,
    description: props.description ?? defaultDescription,
    ogTitle: props.ogTitle ?? defaultOgTitle,
    ogDescription: props.ogDescription ?? defaultOgDescription,
    keywords: props.keywords ?? defaultKeywords,
    favicon: `${siteUrl}${favicon}`,
    // Per-page ogImage (e.g. a news article's Storage URL) is an absolute URL
    // used as-is; the siteMetadata default is a relative path under siteUrl.
    ogImage: props.ogImage ?? `${siteUrl}${ogImage}`,
    siteUrl: props.siteUrl ?? siteUrl,
  };

  return (
    <Head>
      <title>{seo.title}</title>
      <meta httpEquiv="X-UA-Compatible" content="IE=Edge; chrome=1" />
      <meta httpEquiv="subject" content="website" />
      <meta httpEquiv="author" content="하민호, 양원석" />
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1.0" />
      <meta
        name="naver-site-verification"
        content="b19b8002ed5eed2d099c93752e8c4e37f86ce279"
      />
      <meta
        name="google-site-verification"
        content="8dGPS1J7S4mD2LzyCAPI6GWkO9jtTu1baEseazM1n5E"
      />
      <meta name="title" content={seo.title} />
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={canonical} />
      {isLocalized &&
        locales.map(locale => (
          <link
            key={locale}
            rel="alternate"
            hrefLang={locale}
            href={`${siteUrl}/${locale}${localeLess}`}
          />
        ))}
      {isLocalized && (
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`${siteUrl}/ko${localeLess}`}
        />
      )}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={seo.ogTitle} />
      <meta property="og:description" content={seo.ogDescription} />
      <meta property="og:image" content={seo.ogImage} />
      <meta property="og:url" content={canonical} />
      <meta name="robots" content="ALL" />
      <meta property="og:locale" content={ogLocale} />
      <meta property="al:web:url" content={seo.siteUrl} />
      <meta name="keywords" content={seo.keywords} />
      <link rel="icon" href={seo.favicon} />
      {props.children}
    </Head>
  );
};

export default SEO;
