import { CompanyInfo, HistoryItem, Project } from "./types";

export const COMPANY_INFO: CompanyInfo = {
  name: {
    ko: "정훈건설 주식회사",
    en: "Jeonghun Construction Co., Ltd.",
  },
  ceo: {
    ko: "김지용",
    en: "Kim Ji-yong",
  },
  headOffice: {
    ko: "경기도 군포시 한세로66번길16, 4층(당정동, 기정빌딩)",
    en: "4F, Gijeong Building, 16, Hanse-ro 66beon-gil, Gunpo-si, Gyeonggi-do (Dangjeong-dong)",
  },
  contact: "031-398-1383",
  fax: "031-398-1390",
  establishmentDate: {
    ko: "1996년 08월 26일",
    en: "August 26, 1996",
  },
  businessRegistration: [
    {
      ko: "토목건축공사업 제 10-0093호",
      en: "Civil & Architectural Construction No. 10-0093",
    },
    {
      ko: "부동산개발업등록증 경기220033",
      en: "Real Estate Development: Gyeonggi No. 220033",
    },
  ],
  mission: {
    ko: "고객의 만족을 제일주의로 하는 시공서비스를 약속 드리며 귀사의 동반자로써 고품질 시공으로 고객님께 보답하겠습니다.",
    en: "We promise to deliver construction services that place customer satisfaction above all else, and we are committed to repaying our clients' trust through high-quality workmanship as your dedicated partner.",
  },
};

export const HISTORY: HistoryItem[] = [
  {
    year: "1996",
    monthDay: "08.26",
    description: {
      ko: "회사설립등기 (대표이사 박정준 취임)",
      en: "Company founded (Rep. Director: Park Jeong-jun)",
    },
  },
  {
    year: "1999",
    monthDay: "03.06",
    description: {
      ko: "대표이사 변경 (대표이사 이광호 취임), 본점변경: 경기도 군포시 금정동",
      en: "New Rep. Director Lee Gwang-ho appointed; HQ relocated to Geumjeong-dong",
    },
  },
  {
    year: "1999",
    monthDay: "04.19",
    description: {
      ko: "대표이사 변경 (대표이사 김지용 취임)",
      en: "Representative Director Kim Ji-yong appointed",
    },
  },
  {
    year: "1999",
    monthDay: "10.19",
    description: {
      ko: "토목건축업 등록 (자본금 1,100,000,000원)",
      en: "Civil & Architectural Construction business registered (Capital: KRW 1.1B)",
    },
  },
  {
    year: "1999",
    monthDay: "12.24",
    description: {
      ko: "품질보증체제인증서 획득(한국생산성본부인증원)",
      en: "Quality Assurance System Certificate obtained",
    },
  },
  {
    year: "2004",
    monthDay: "02.11",
    description: {
      ko: "자본금 증자 (자본금 1,250,000,000원)",
      en: "Capital increased to KRW 1.25 billion",
    },
  },
  {
    year: "2007",
    monthDay: "12.01",
    description: {
      ko: "자본금 증자 (자본금 1,450,000,000원)",
      en: "Capital increased to KRW 1.45 billion",
    },
  },
  {
    year: "2014",
    monthDay: "11.18",
    description: {
      ko: "본점변경: 경기도 군포시 한세로66번길 16, 4층",
      en: "Head office relocated to current address (Hanse-ro, Gunpo-si)",
    },
  },
];

export const MAJOR_PROJECTS: Project[] = [
  {
    id: 1,
    name: { ko: "서울시 대주빌딩 신축공사", en: "Seoul City Daeju Building Construction" },
    client: { ko: "김재수 외 11인", en: "Kim Jae-su etc." },
    period: "03.01.20 - 03.12.30",
    image: "/images/잠원동대주빌딩신축공사.png",
  },
  {
    id: 2,
    name: { ko: "군포고 체육관 신축공사", en: "Gunpo High School Gymnasium Construction" },
    client: { ko: "군포고등학교", en: "Gunpo High School" },
    period: "04.11.24 - 05.06.15",
    image: "/images/군포고체육관신축공사.png",
  },
  {
    id: 3,
    name: { ko: "성남시 경로당 신축공사", en: "Seongnam City Senior Center Construction" },
    client: { ko: "성남시", en: "Seongnam City" },
    period: "01.06.12 - 01.09.09",
    image: "/images/분당경로당신축공사.png",
  },
  {
    id: 4,
    name: { ko: "동탄 타래프라자 신축공사", en: "Tongtan City Tare Plaza Construction" },
    client: { ko: "정윤철", en: "Jeong Yun-cheol" },
    period: "06.08.01 - 07.10.01",
    image: "/images/동탄타래프라자신축공사.png",
  },
  {
    id: 5,
    name: { ko: "양평 공공하수처리시설 조성사업", en: "Yangpyeong County Public Sewage & Treatment Facility Construction" },
    client: { ko: "양평군 환경사업소", en: "Yangpyeong County" },
    period: "2010.01.25 - 2011.07.29",
    image: "/images/양평공공하수처리시설 주민친화적 환경시설 조성사업.jpg",
  },
  {
    id: 6,
    name: { ko: "청계 단독주택 신축공사", en: "Seoul City Detached House Construction" },
    client: { ko: "개인", en: "Private" },
    period: "03.06.05 - 04.05.15",
    image: "/images/청계단독주택신축공사.png",
  },
  {
    id: 7,
    name: { ko: "파주 원룸 신축공사", en: "Paju City Studio Apartment Construction" },
    client: { ko: "개인", en: "Private" },
    period: "01.06.15 - 01.11.14",
    image: "/images/파주원룸신축공사.png",
  },
  {
    id: 8,
    name: { ko: "공군비행단 병영시설 신축공사", en: "Air Force Base Barracks Construction" },
    client: { ko: "육군양평 지구", en: "Army Yangpyeong" },
    period: "01.06.11 - 01.11.12",
    image: "/images/공군비행단병영시설신축공사.png",
  },
  {
    id: 9,
    name: { ko: "화성 메가몰드 공장 신축공사", en: "Hwaseong City Mega Mold Factory Construction" },
    client: { ko: "(주)메가몰드", en: "Mega Mold Co." },
    period: "2013.07.10 - 2013.11.30",
    image: "/images/화성메가몰드공장 신축공화.png",
  },
  {
    id: 10,
    name: { ko: "일산문촌 사회복지관 건립공사", en: "Goyang City Social Welfare Center Construction" },
    client: { ko: "LH인천지역본부", en: "LH Incheon HQ" },
    period: "16.10.04 - 16.12.17",
    image: "/images/일산문촌 사회복지관 건립공사.png",
  },
  {
    id: 11,
    name: { ko: "화정2통 경로당 신축공사", en: "Suwon City Senior Center Construction" },
    client: { ko: "수원시", en: "Suwon City" },
    period: "01.06.12 - 01.09.09",
    image: "/images/화정2통 경로당 신축공사.png",
  },
  {
    id: 12,
    name: { ko: "씨엘뷰 오피스텔 리모델링공사", en: "CL View Officetel Remodeling Construction" },
    client: { ko: "하영개발", en: "Hayeong Dev." },
    period: "17.10.11 - 20.08.31",
    image: "/images/씨엘뷰오피스텔리모델링공사.png",
  },
  {
    id: 13,
    name: { ko: "부천 작동 다세대주택 신축공사", en: "Bucheon City Multi-family Housing Construction" },
    client: { ko: "(주)포시아", en: "Posia Co." },
    period: "2018.09.07 - 2019.03.06",
    image: "/images/부천작동다세대주택신축공사.png",
  },
  {
    id: 14,
    name: { ko: "음성 일반산업단지 공장 신축공사", en: "Eumseong County General Industrial Complex Factory Construction" },
    client: { ko: "(주)엠에스켐", en: "MS Chem Co." },
    period: "2019.02.25 - 2019.06.25",
    image: "/images/엠에스켐 음성일반산업단지 공장 신축공사.png",
  },
  {
    id: 15,
    name: { ko: "수원 고색SP 복합빌딩 신축공사", en: "Suwon City Complex Building Construction" },
    client: { ko: "스위트플레이스", en: "Sweet Place Co." },
    period: "13.04.01 - 17.03.31",
    image: "/images/고색SP복합빌딩신축공사.png",
  },
  {
    id: 16,
    name: { ko: "부천 다세대주택 신축공사", en: "Bucheon City Multi-family Housing Construction" },
    client: { ko: "개인", en: "Private" },
    period: "06.06.20 - 07.06.28",
    image: "/images/부천다세대신축공사.png",
  },
  {
    id: 17,
    name: { ko: "수원 대야동 판디아메디텍 사옥 신축공사", en: "Suwon City Panda Ameditech Office Building Construction" },
    client: { ko: "(주)판디아메디텍", en: "Panda Ameditech Co." },
    period: "2021.12.01 - 2022.08.31",
    image: "/images/대야동판디아메디텍 사옥 신축공사.png",
  },
  {
    id: 18,
    name: { ko: "삼척 풀빌라 및 근생 신축공사", en: "Samcheok City Pool Villa and Neighborhood Living Facility Construction" },
    client: { ko: "최영식", en: "Choi Yeong-sik" },
    period: "20.10.13 - 22.03.30",
    image: "/images/삼척 풀빌라 및 근생신축공사.png",
  },
  {
    id: 19,
    name: { ko: "의왕 백운밸리 주차복합건물 신축공사", en: "Uiwang City Parking Complex Building Construction" },
    client: { ko: "(주)서린파트너스", en: "Seorin Partners" },
    period: "2021.04.01 - 2022.04.30",
    image: "/images/의왕백운밸리주차복합건물 신축공사.png",
  },
  {
    id: 20,
    name: { ko: "의왕시 학의동 주택 신축공사", en: "Uiwang City Multi-family Housing Construction" },
    client: { ko: "장0연", en: "Jang 0-yeon" },
    period: "2021.09.01 - 2022.04.30",
    image: "/images/의왕시 학의동주택1 신축공사.jpg",
  },
];
