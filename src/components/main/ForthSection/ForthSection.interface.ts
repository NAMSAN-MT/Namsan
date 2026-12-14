import { ISecondSectionProps } from '../SecondSection/SecondSection.interface';
import { WithIntlProps } from '@Hocs/withTranslations';
import { NewsMin } from '@Interface/api.interface';
interface IForthSectionProps extends ISecondSectionProps, WithIntlProps {
  isMobile: boolean;
  isTablet: boolean;
  initialNewsList?: Omit<NewsMin, 'date'>[];
}
export type { IForthSectionProps };
