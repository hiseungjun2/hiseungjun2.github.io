import profileImage from '../assets/profile.jpg';

export interface HeroData {
  name: string;
  role: string;
  description: string;
  profileImageUrl: string;
}

export interface PhilosophyItem {
  title: string;
  description: string;
  icon: string;
}

export interface AboutData {
  paragraphs: string[];
  philosophies: PhilosophyItem[];
}

export interface ProjectDetailGroup {
  title: string;
  items: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  domain: string;
  tech: string[];
  details?: ProjectDetailGroup[];
  duration?: string;
}

export interface SkillItem {
  name: string;
  level: 'Expert' | 'Advanced' | 'Intermediate' | 'Beginner';
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  description: string;
  highlights?: string[];
}

export interface EducationItem {
  institution: string;
  duration: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface SocialLink {
  name: string;
  href: string;
}

export interface PortfolioConfig {
  hero: HeroData;
  about: AboutData;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  techStack: SkillCategory[];
  education: EducationItem[];
  certifications: CertificationItem[];
  contact: {
    email: string;
    socials: SocialLink[];
  };
  footer: {
    copyrightName: string;
    links: SocialLink[];
  };
}

export const portfolioConfig: PortfolioConfig = {
  hero: {
    name: '김승준',
    role: 'Software Developer & Application Architect',
    description: '복잡한 문제를 단순하고 효율적인 코드로 해결하는 것을 즐깁니다. 사용자 중심의 기술 스택을 활용하여 확장 가능한 서비스를 구축합니다.',
    profileImageUrl: profileImage,
  },
  about: {
    paragraphs: [
      '안녕하세요. 기술을 통해 사용자의 일상을 개선하고 비즈니스 성장을 돕는 풀스택 개발자 김승준입니다. 프론트엔드와 백엔드의 유기적인 통합 아키텍처 설계와 더불어, 개발팀의 생산성을 보장하는 지속 가능한 인프라 및 CI/CD 환경 구축을 지향합니다.',
      '복잡한 대용량 트래픽 상황에서도 탄력적으로 대처할 수 있도록 클라우드 환경 설계와 데이터베이스 최적화에 깊은 관심을 가지고 연구해 오고 있습니다.',
    ],
    philosophies: [
      {
        title: '기술적 정교함 (Technical Precision)',
        description: '단순히 작동하는 코드를 넘어 확장 가능하고 유지보수가 쉬운 시스템 설계를 최우선으로 생각합니다. 깨끗한 추상화와 테스트 주도 방식을 지향합니다.',
        icon: 'architecture',
      },
      {
        title: '비즈니스 시너지 (Business Synergy)',
        description: '기술은 비즈니스의 문제를 해결하기 위한 도구입니다. 사용자 요구사항을 면밀히 분석하고 기획에 부합하는 적절한 아키텍처를 구현해 냅니다.',
        icon: 'handshake',
      },
      {
        title: '지속적인 학습 (Continuous Growth)',
        description: '트렌드 변화가 빠른 웹 에코시스템에서 유연한 태도로 신기술을 습득하고 프로젝트 상황에 맞추어 검증한 뒤 최적화하여 현업에 주도적으로 도입합니다.',
        icon: 'insights',
      },
    ],
  },
  experience: [
    {
      company: 'SK주식회사 AX',
      role: 'Software Engineer',
      duration: '2022.05 - Present',
      description: '대외 고객사를 대상으로 SI 프로젝트를 수행하며, 분석/설계/개발 및 업무 PL 을 담당합니다.',
      highlights: [
        'CJ올리브영 글로벌B2B프로덕트 통합 Devops 운영 (Vue, Spring Boot)',
        'CJ올리브영 브랜드통합관리시스템 구축 (Vue, Spring Boot)',
        '현대홈쇼핑 차세대 시스템 구축 (Nexacro, Spring Boot)',
      ]
    },
    {
      company: '롯데정보통신',
      role: 'Software Engineer',
      duration: '2019.02 - 2022.05',
      description: '롯데그룹 계열사 및 대외 고객사를 대상으로 유통, 이커머스, CRM 등 다양한 도메인의 대규모 시스템 구축 및 고도화 개발을 담당했습니다.',
      highlights: [
        '코리아세븐 기간계 업무 시스템 구축 (Nexacro, Spring Boot)',
        '롯데정보통신 데이터 전환 솔루션 구축 (자사 사내 아이디어 공모전 신사업 부문 수상)',
        '굿네이버스 회원관리시스템 리뉴얼 (Nexacro, Spring F/W)',
      ]
    }
  ],
  projects: [
    {
      title: 'CJ올리브영 글로벌B2B프로덕트 통합 Devops 운영',
      description: '국내 브랜드 운영 시스템(BOS), 글로벌 B2B 수출 시스템(GBE), 글로벌 주문관리 시스템(GOS)의 기준정보·상품·주문 파트 운영 PL',
      domain: '유통',
      tech: ['Vue', 'Spring Boot'],
      duration: '2025.08 - Present',
      details: [
        {
          title: '기준정보 담당 업무 수행',
          items: [
            '브랜드, 채널, 협력사 등 업무 기준정보 관리',
            'SAP, OCI 등 이기종 DB 와의 인터페이스 연동',
            'GBE 를 글로벌 기준정보로 마스터로 운영 및 GOS 와 연계',
          ]
        },
        {
          title: '상품 담당 업무 수행',
          items: [
            'PB브랜드 상품 등록 및 승인, 가격변경, 단종 등 라이프사이클 관리',
            'GBE 와 GOS 간 상품 인터페이스 개발 및 연동',
          ]
        },
        {
          title: '주문관리 업무 수행',
          items: [
            '글로벌 B2C(라쿠텐/큐텐) 및 B2B 채널 주문 수집 및 출고까지 관리하는 시스템',
            'B2B 주문/출고 프로세스 운영',
            '외부 시스템(라쿠텐, 큐텐, GMS, SPS(EDI), Lois(미국WMS) 와의 인터페이스 연동',
          ]
        }
      ]
    },
    {
      title: 'CJ올리브영 브랜드통합관리시스템 구축',
      description: 'CJ올리브영의 PB 브랜드에 대한 상품 등 관리 시스템 구축 프로젝트',
      domain: '유통',
      tech: ['Vue', 'Spring Boot'],
      duration: '2024.08 - 2025.08',
      details: [
        {
          title: '국내/글로벌영업, 계약/상표권관리, 제작관리 등 업무파트 담당',
          items: [
            '국내채널 주문내역 관리 및 출고처리 관리',
            '글로벌채널 발주내역 처리 및 수출 서류 관리 (C/I, C/L/ B/L)',
            '글로벌채널 전표 빌링 및 세금계산서 처리',
            '협력사별 계약 관리 및 브랜드 상표권 관리',
            '온라인/오프라인 컨텐츠 생성 및 관리',
          ]
        },
        {
          title: '레거시 시스템 및 현업 요구사항 분석',
          items: [
            '수출입시스템(AS-IS) 소스 분석',
            '요구사항 정의서 기준 현업 미팅을 통한 확정',
          ]
        },
        {
          title: '시스템 설계 및 개발 진행',
          items: [
            '국내채널 (사방넷) 주문수집 인터페이스 개발',
            'CJ대한통운과의 KAFKA 연동을 통한 출고처리 모듈 개발',
            '글로벌채널 발주전표 SAP 인터페이스 연동 개발 (빌링/세금계산서)'
          ]
        }
      ]
    },
    {
      title: '현대홈쇼핑 차세대 시스템 구축',
      description: '현대홈쇼핑 차세대 시스템(업무통합/협력사/상담시스템/HMALL 등) 구축 프로젝트',
      domain: '이커머스',
      tech: ['Nexacro', 'Spring Boot'],
      duration: '2022.10 - 2023.12',
      details: [
        {
          title: 'MSA 아키텍처를 통한 업무 별 시스템 인터페이스 진행',
          items: []
        },
        {
          title: '상품(기준정보) 담당 개발 업무 수행',
          items: [
            '상품 정보 등록/수정 프로세스 설계 및 모듈 개발',
            '신규 상품 승인 프로세스 설계 및 모듈 개발',
            'OPENAPI 상품 등록/수정 대응 개발 진행'
          ]
        },
        {
          title: '협력사 대응 담당 개발 업무 수행',
          items: [ ]
        }
      ]
    },
    {
      title: '코리아세븐 기간계 업무 시스템 구축',
      description: '코리아세븐 기간계업무(FD지원/통합정산/자산관리) 시스템 구축 프로젝트',
      domain: '유통',
      tech: ['Nexacro', 'Spring Boot',],
      duration: '2021.06 - 2022.02',
      details: [
        {
          title: '자산관리시스템 담당 개발 업무 수행',
          items: [
            '코리아세븐이 보유중인 자산/물품을 관리하는 시스템',
            '본사 및 점포가 보유한 기초자산데이터 파악 및 분석',
            '신규/리뉴얼/폐점 등 점포에서 발생하는 공사 프로세스 정의 및 개발',
            '외부 전자결재 모듈 사용'
          ]
        },
        {
          title: 'SAP 시스템과의 인터페이스 개발 및 연동',
          items: [
            '보유자산 중 폐기/매각대상 자산 처리',
            '인터페이스를 통해 자산관리시스템-SAP시스템과의 데이터 연동'
          ]
        }
      ]
    },
    {
      title: '롯데정보통신 데이터 전환 솔루션 구축',
      description: '자사 사내 아이디어 공모전 신사업 아이디어 부문 수상',
      domain: 'Tech',
      tech: ['Bootstrap', 'Spring F/W'],
      duration: '2020.06 - 2021.03',
      details: [
        {
          title: '자사가 보유중인 DB 마이그레이션 솔루션의 고도화 진행 개발',
          items: [
            '레거시 모듈의 핵심부분(전환엔진) 추출',
            'Spring F/W, Bootstrap 을 사용하여 프론트/백엔드 개발',
            '전환에 필요한 메타데이터, 전환쿼리 자동 생성 개발',
            '엔진을 통한 DB to DB 마이그레이션 진행'
          ]
        },
        {
          title: '마이그레이션 프로세스 경험',
          items: [ ]
        }
      ]
    },
    {
      title: '굿네이버스 회원관리시스템 리뉴얼',
      description: '굿네이버스에 후원중인 회원을 관리하는 시스템 구축',
      domain: 'CRM',
      tech: ['Nexacro', 'Spring F/W'],
      duration: '2019.03 - 2020.02',
      details: [
        {
          title: '회원이 정기/일시적으로 납부하는 회비관리 모듈 담당',
          items: [
            '신용카드 등 다양한 방식의 회비결제 모듈 개발',
            '결제사(KG이니시스)의 외부 모듈을 사용한 가상계좌 납부방식 구현'
          ]
        },
        {
          title: '내부 시스템과의 연동을 위한 REST API 기반의 인터페이스 개발 진행',
          items: [ ]
        }
      ]
    },
  ],
  techStack: [
    {
      title: 'Frontend',
      icon: 'devices',
      skills: [
        { name: 'Nexacro UI', level: 'Expert' },
        { name: 'Javascript', level: 'Advanced' },
        { name: 'React / Vue.js', level: 'Advanced' },
      ],
    },
    {
      title: 'Backend',
      icon: 'database',
      skills: [
        { name: 'Spring Boot', level: 'Expert' },
        { name: 'Node.js', level: 'Advanced' },
        { name: 'MySQL', level: 'Advanced' },
        { name: 'Oracle', level: 'Advanced' },
      ],
    },
    {
      title: 'Infra & DevOps',
      icon: 'cloud',
      skills: [
        { name: 'AWS (EC2, S3, RDS)', level: 'Advanced' },
      ],
    },
  ],
  education: [
    {
      institution: '경남과학기술대학교',
      duration: '2013 - 2019',
      description: '컴퓨터공학과 학사 졸업',
    },
  ],
  certifications: [
    { title: '정보처리기사', issuer: 'KISA' },
    { title: 'SQL 개발자 (SQLD)', issuer: 'KDATA' },
  ],
  contact: {
    email: 'biz.seungjun.kim@gmail.com',
    socials: [
      { name: 'LinkedIn', href: '#' },
      { name: 'GitHub', href: '' },
    ],
  },
  footer: {
    copyrightName: 'KIM SEUNGJUN',
    links: [
      { name: 'LinkedIn', href: '#' },
      { name: 'GitHub', href: '#' },
      { name: 'RSS', href: '#' },
    ],
  },
};
