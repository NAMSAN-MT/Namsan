import type { ReactElement } from 'react';

export type MainCategoryType = {
  id: string;
  name: string;
  children?: ReactElement<SubCategoryType>[];
  language?: string;
};

export type SubCategoryType = {
  sub_id: string;
  name: string;
};
