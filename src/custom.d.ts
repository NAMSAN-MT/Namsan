declare module '*.svg' {
  const content: string;
  export default content;
}

// next/image-types/global 이 '*.svg' 를 any 로 선언해 위 선언이 무시된다.
// TS는 접두사가 더 긴 패턴을 우선하므로, 실제 import 경로(@Images/)로 한 번 더
// 선언해 SVG import 를 string(asset/resource URL)으로 고정한다.
declare module '@Images/*.svg' {
  const content: string;
  export default content;
}

declare module '*.otf' {
  const content: string;
  export default content;
}

declare module '*.ico' {
  const content: string;
  export default content;
}

// NOTE: *.png / *.jpg / *.gif are intentionally NOT declared here.
// Next provides them as StaticImageData via next/image-types/global
// (referenced from next-env.d.ts); migrated code uses `img.src`.
