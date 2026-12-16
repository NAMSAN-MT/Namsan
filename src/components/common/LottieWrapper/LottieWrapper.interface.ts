import { EventListener } from 'react-lottie';

interface ILottieWrapperProps {
  animationData: object;
  width?: number;
  height?: number;
  loop?: boolean;
  autoplay?: boolean;
  stop?: boolean;
  isPaused?: boolean;
  eventListeners?: ReadonlyArray<EventListener>;
}

export type { ILottieWrapperProps };
