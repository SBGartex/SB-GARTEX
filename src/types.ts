import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image_url: string;
  description: string;
  created_at: string;
}

export interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  created_at: string;
}

export type Language = 'en' | 'ko';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      visualizer: '3D Visualizer',
      sketch: 'Sketch Tool',
      blog: 'Insights',
      admin: 'Admin'
    },
    hero: {
      title: 'Global Apparel OEM/ODM Excellence',
      subtitle: 'Premium quality manufacturing with cutting-edge technology for the world\'s leading brands.',
      cta: 'Explore Solutions'
    },
    visualizer: {
      title: '3D Garment Visualizer',
      style: 'Style',
      color: 'Color',
      size: 'Size',
      chest: 'Chest (cm)',
      length: 'Length (cm)'
    }
  },
  ko: {
    nav: {
      home: '홈',
      portfolio: '포트폴리오',
      visualizer: '3D 비주얼라이저',
      sketch: '스케치 툴',
      blog: '인사이트',
      admin: '관리자'
    },
    hero: {
      title: '글로벌 어패럴 OEM/ODM의 정점',
      subtitle: '세계 최고의 브랜드들을 위한 최첨단 기술과 프리미엄 품질의 제조 솔루션.',
      cta: '솔루션 탐색'
    },
    visualizer: {
      title: '3D 가먼트 비주얼라이저',
      style: '스타일',
      color: '색상',
      size: '사이즈',
      chest: '가슴 둘레 (cm)',
      length: '총장 (cm)'
    }
  }
};
