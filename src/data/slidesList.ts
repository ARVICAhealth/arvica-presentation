import { ComponentType } from 'react';
import { Slide2Name } from '../components/slides/Slide2Name';
import { Slide5Product1 } from '../components/slides/Slide5Product1';
import { Slide6Product2 } from '../components/slides/Slide6Product2';
import { Slide7Product3 } from '../components/slides/Slide7Product3';
import { Slide8Market } from '../components/slides/Slide8Market';
import { Slide9BusinessModel } from '../components/slides/Slide9BusinessModel';
import { Slide10Investment } from '../components/slides/Slide10Investment';
import { Slide11Equity } from '../components/slides/Slide11Equity';
import { Slide12RoadmapTeam } from '../components/slides/Slide12RoadmapTeam';

export interface SlideItem {
  id: number;
  title: string;
  navTitle: string;
  category: string;
  component: ComponentType;
}

export const SLIDES_LIST: SlideItem[] = [
  {
    id: 1,
    title: 'آرویکا یعنی چه؟',
    navTitle: 'آرویکا',
    category: 'هویت',
    component: Slide2Name,
  },
  {
    id: 2,
    title: 'محصول اول: پلتفرم مدیریت هوشمند آزمایشگاه',
    navTitle: 'محصول اول',
    category: 'محصولات',
    component: Slide5Product1,
  },
  {
    id: 3,
    title: 'محصول دوم: سیستم اطلاعات آزمایشگاهی نسل بعد',
    navTitle: 'محصول دوم',
    category: 'محصولات',
    component: Slide6Product2,
  },
  {
    id: 4,
    title: 'محصول سوم: فراتر از آزمایشگاه',
    navTitle: 'محصول سوم',
    category: 'محصولات',
    component: Slide7Product3,
  },
  {
    id: 5,
    title: 'فرصت بازار',
    navTitle: 'بازار',
    category: 'بازار',
    component: Slide8Market,
  },
  {
    id: 6,
    title: 'مدل درآمدی',
    navTitle: 'درآمد',
    category: 'کسب‌وکار',
    component: Slide9BusinessModel,
  },
  {
    id: 7,
    title: 'درخواست سرمایه و تخصیص',
    navTitle: 'سرمایه',
    category: 'مالی',
    component: Slide10Investment,
  },
  {
    id: 8,
    title: 'مدل‌های مشارکت',
    navTitle: 'مشارکت',
    category: 'شرایط سهام',
    component: Slide11Equity,
  },
  {
    id: 9,
    title: 'برنامه اجرا و تیم',
    navTitle: 'نقشه راه',
    category: 'نقشه راه',
    component: Slide12RoadmapTeam,
  },
];
