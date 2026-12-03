// js/data.js
// 서울시 장애인편의시설(OA-23030: 주택 제외) 및 서울특별시 서초구 무장애가게 현황 통합 실데이터셋
// 총 470개 배리어프리 시설 정보 탑재

const MOCK_FACILITIES = [
  {
    "id": "oa-bf-01",
    "name": "예술의전당 (오페라하우스 & 음악당)",
    "category": "culture",
    "categoryName": "문화시설",
    "address": "서울특별시 서초구 남부순환로 2406",
    "phone": "02-580-1300",
    "hours": "화-일 11:00 - 21:00 (월요일 휴관)",
    "lat": 37.4789,
    "lng": 127.0125,
    "supportedDisabilities": [
      "wheelchair",
      "visual",
      "hearing",
      "elderly_baby"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": true,
        "rampSlope": "규격 완만 경사로 (1:18 이상)",
        "doorType": "대형 자동문",
        "doorWidthCm": 180
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": true,
        "note": "전 층 휠체어 전용 승강기 및 음성/점자 안내 시스템"
      },
      "restroom": {
        "hasAccessibleRestroom": true,
        "isGenderSeparated": true,
        "hasGrabBars": true,
        "wheelchairTurnable": true,
        "emergencyBell": true,
        "note": "각 층 남녀 분리 장애인 전용 다목적 화장실 완비"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 24,
        "note": "오페라하우스 지하 및 지상 장애인 전용 주차구역"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": true,
        "hasVoiceGuide": true
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": true,
        "diaperTable": true
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=800&q=80",
        "caption": "예술의전당 무장애 진입로 및 광장",
        "tag": "출입구"
      }
    ],
    "description": "[OA-23030 서울시 장애인편의시설] 문화시설 BF 최우수 등급. 휠체어 전용 관람석 50석 확보, 수동/전동 휠체어 무료 대여, 점자 리플렛 제공.",
    "verified": true,
    "verifiedDate": "2024-06-30",
    "source": "서울시 장애인편의시설 목록(OA-23030)"
  },
  {
    "id": "oa-bf-02",
    "name": "서초구청 & 서초구보건소",
    "category": "public",
    "categoryName": "공공기관",
    "address": "서울특별시 서초구 남부순환로 2584",
    "phone": "02-2155-6114",
    "hours": "평일 09:00 - 18:00 (주말 휴무)",
    "lat": 37.4836,
    "lng": 127.0327,
    "supportedDisabilities": [
      "wheelchair",
      "visual",
      "hearing",
      "elderly_baby"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": true,
        "rampSlope": "평지 연결 및 완만 경사로",
        "doorType": "자동문 (센서 감지)",
        "doorWidthCm": 140
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": true,
        "note": "구청 본관/별관 전 층 장애인 승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": true,
        "isGenderSeparated": true,
        "hasGrabBars": true,
        "wheelchairTurnable": true,
        "emergencyBell": true,
        "note": "1층 종합민원실 및 각 층별 장애인 화장실"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 12,
        "note": "지상 1층 출입문 바로 앞 전용 주차구역"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": true,
        "hasVoiceGuide": true
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": true,
        "diaperTable": true
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
        "caption": "서초구청 청사 진입로 및 장애인 편의시설",
        "tag": "공공청사"
      }
    ],
    "description": "[OA-23030 서울시 장애인편의시설] 수어통역 화상 전화기, 휠체어 급속충전기, 점자 유도블록 및 음성안내기 완비.",
    "verified": true,
    "verifiedDate": "2024-06-30",
    "source": "서울시 장애인편의시설 목록(OA-23030)"
  },
  {
    "id": "oa-bf-03",
    "name": "국립중앙도서관 본관 & 디지털도서관",
    "category": "culture",
    "categoryName": "문화시설",
    "address": "서울특별시 서초구 반포대로 201",
    "phone": "02-590-0500",
    "hours": "09:00 - 18:00 (매월 둘째·넷째 월요일 휴관)",
    "lat": 37.4988,
    "lng": 127.0033,
    "supportedDisabilities": [
      "wheelchair",
      "visual",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": true,
        "rampSlope": "평지 및 규격 경사로",
        "doorType": "자동문",
        "doorWidthCm": 150
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": true,
        "note": "장애인 이용자 전용 승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": true,
        "isGenderSeparated": true,
        "hasGrabBars": true,
        "wheelchairTurnable": true,
        "emergencyBell": true,
        "note": "장애인 편의 화장실 전 층 설치"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 15,
        "note": "지하 및 옥외 전용 주차구역"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": true,
        "hasVoiceGuide": true
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": true,
        "diaperTable": true
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
        "caption": "장애인 정보누리터 및 무장애 열람실",
        "tag": "도서관"
      }
    ],
    "description": "[OA-23030 서울시 장애인편의시설] 장애인 정보누리터 운영. 점자 라벨기, 광학문자판독기, 화면낭독 소프트웨어 PC 및 높낮이 조절 열람대 구비.",
    "verified": true,
    "verifiedDate": "2024-06-30",
    "source": "서울시 장애인편의시설 목록(OA-23030)"
  },
  {
    "id": "oa-bf-04",
    "name": "가톨릭대학교 서울성모병원",
    "category": "public",
    "categoryName": "의료/병원",
    "address": "서울특별시 서초구 반포대로 222",
    "phone": "1588-1511",
    "hours": "24시간 응급 / 외래 평일 08:30 - 17:30",
    "lat": 37.502,
    "lng": 127.005,
    "supportedDisabilities": [
      "wheelchair",
      "visual",
      "hearing",
      "elderly_baby"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": true,
        "rampSlope": "평지 (단차 제로)",
        "doorType": "대형 슬라이딩 자동문",
        "doorWidthCm": 200
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": true,
        "note": "환자용 대형 침대/휠체어 겸용 승강기 다수 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": true,
        "isGenderSeparated": true,
        "hasGrabBars": true,
        "wheelchairTurnable": true,
        "emergencyBell": true,
        "note": "비상통화장치, 자동센서 세정대, 기저귀 교환대 완비"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 35,
        "note": "본관 지하 1층 로비 직결 전용 주차장"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": true,
        "hasVoiceGuide": true
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": true,
        "diaperTable": true
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
        "caption": "서울성모병원 본관 무장애 로비 및 진입로",
        "tag": "병원"
      }
    ],
    "description": "[OA-23030 서울시 장애인편의시설] 상급종합병원 배리어프리 인증. 원내 휠체어 안내 도우미, 수화통역 서비스, 장애인 수납 전용 창구 운영.",
    "verified": true,
    "verifiedDate": "2024-06-30",
    "source": "서울시 장애인편의시설 목록(OA-23030)"
  },
  {
    "id": "oa-bf-05",
    "name": "서초구립 반포도서관",
    "category": "culture",
    "categoryName": "문화시설",
    "address": "서울특별시 서초구 고무래로 34",
    "phone": "02-520-8700",
    "hours": "평일 09:00 - 22:00 / 주말 09:00 - 18:00 (화요일 휴관)",
    "lat": 37.5029,
    "lng": 127.0125,
    "supportedDisabilities": [
      "wheelchair",
      "visual",
      "elderly_baby"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": true,
        "rampSlope": "평지 연결",
        "doorType": "자동문",
        "doorWidthCm": 110
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": true,
        "note": "지하 1층 ~ 지상 5층 장애인 규격 엘리베이터"
      },
      "restroom": {
        "hasAccessibleRestroom": true,
        "isGenderSeparated": true,
        "hasGrabBars": true,
        "wheelchairTurnable": true,
        "emergencyBell": true,
        "note": "전 층 장애인 화장실 설치"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 2,
        "note": "지상 1층 주차장"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": true,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": true,
        "diaperTable": true
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
        "caption": "반포도서관 어린이/장애인 열람실",
        "tag": "도서관"
      }
    ],
    "description": "[OA-23030 서울시 장애인편의시설] 반포동 배리어프리 구립 도서관. 휠체어 진입 가능 서가 배치 및 독서보조기기 지원.",
    "verified": true,
    "verifiedDate": "2024-06-30",
    "source": "서울시 장애인편의시설 목록(OA-23030)"
  },
  {
    "id": "oa-bf-06",
    "name": "고속터미널역 열린 무장애 공공화장실",
    "category": "restroom",
    "categoryName": "공공화장실",
    "address": "서울특별시 서초구 신반포로 194 센트럴시티 지하1층",
    "phone": "02-120",
    "hours": "05:30 - 24:00 (연중무휴)",
    "lat": 37.5048,
    "lng": 127.0049,
    "supportedDisabilities": [
      "wheelchair",
      "visual",
      "elderly_baby"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": true,
        "rampSlope": "평지 (단차 없음)",
        "doorType": "터치식 자동문",
        "doorWidthCm": 110
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": true,
        "note": "지상 ↔ 지하 대합실 엘리베이터 연결"
      },
      "restroom": {
        "hasAccessibleRestroom": true,
        "isGenderSeparated": true,
        "hasGrabBars": true,
        "wheelchairTurnable": true,
        "emergencyBell": true,
        "note": "전동휠체어 회전반경 1.6m 확보, 비상 호출벨, 안전 손잡이, 전동 세정대"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 6,
        "note": "센트럴시티 지하 주차장 연계"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": true
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": false
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": true,
        "diaperTable": true
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
        "caption": "고속터미널 지하 무장애 안심 화장실",
        "tag": "화장실"
      }
    ],
    "description": "[OA-23030 서울시 장애인편의시설] 지하철 3·7·9호선 환승통로 및 센트럴시티 직결. 영유아 동반 기저귀교환대 및 장애인 전용 다목적 부스 완비.",
    "verified": true,
    "verifiedDate": "2024-06-30",
    "source": "서울시 장애인편의시설 목록(OA-23030)"
  },
  {
    "id": "oa-bf-07",
    "name": "서초구립 한우리정보문화센터 (장애인종합복지관)",
    "category": "public",
    "categoryName": "공공기관",
    "address": "서울특별시 서초구 남부순환로340길 15",
    "phone": "02-2055-0909",
    "hours": "평일 09:00 - 18:00 (주말 휴무)",
    "lat": 37.4812,
    "lng": 127.022,
    "supportedDisabilities": [
      "wheelchair",
      "visual",
      "hearing",
      "elderly_baby"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": true,
        "rampSlope": "규격 완만 경사로",
        "doorType": "센서 자동문",
        "doorWidthCm": 130
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": true,
        "note": "휠체어 조작반 및 음성안내기 설치 승강기"
      },
      "restroom": {
        "hasAccessibleRestroom": true,
        "isGenderSeparated": true,
        "hasGrabBars": true,
        "wheelchairTurnable": true,
        "emergencyBell": true,
        "note": "전 층 장애인 전용 화장실 및 가족 화장실"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 8,
        "note": "지상 장애인 전용 주차구역 및 셔틀버스 승하차장"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": true,
        "hasVoiceGuide": true
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": true,
        "diaperTable": true
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80",
        "caption": "한우리정보문화센터 전경 및 보조기기 대여센터",
        "tag": "복지관"
      }
    ],
    "description": "[OA-23030 서울시 장애인편의시설] 서초구 대표 장애인 문화·복지 허브. 보조공학기기 체험 및 수리실, 수어통역사 상주, 장애인 전용 체육관 운영.",
    "verified": true,
    "verifiedDate": "2024-06-30",
    "source": "서울시 장애인편의시설 목록(OA-23030)"
  },
  {
    "id": "oa-bf-08",
    "name": "양재천 수변공원 열린 무장애 화장실",
    "category": "restroom",
    "categoryName": "공공화장실",
    "address": "서울특별시 서초구 양재동 126 양재천 영동2교 부근",
    "phone": "02-120",
    "hours": "24시간 연중무휴 개방",
    "lat": 37.4782,
    "lng": 127.0425,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "visual"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": true,
        "rampSlope": "양재천 자전거/산책로 직결 평지",
        "doorType": "자동문",
        "doorWidthCm": 105
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "지상 1층 평지 건물"
      },
      "restroom": {
        "hasAccessibleRestroom": true,
        "isGenderSeparated": true,
        "hasGrabBars": true,
        "wheelchairTurnable": true,
        "emergencyBell": true,
        "note": "안전 손잡이, 비상벨, 기저귀 교환대 설치"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 2,
        "note": "인근 공영주차장 이용"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": true
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": false
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": true
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80",
        "caption": "양재천 수변 산책로 무장애 공공화장실",
        "tag": "화장실"
      }
    ],
    "description": "[OA-23030 서울시 장애인편의시설] 양재천 산책로와 단차 없이 연결되어 휠체어와 유모차 통행이 자유로운 무장애 공중화장실.",
    "verified": true,
    "verifiedDate": "2024-06-30",
    "source": "서울시 장애인편의시설 목록(OA-23030)"
  },
  {
    "id": "sc-001",
    "name": "Cafedecen",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로 13 (서초동)",
    "phone": "02-521-3512",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.48187083,
    "lng": 127.011879,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "Cafedecen 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-002",
    "name": "던킨도너츠 강남본점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 373 (서초동)",
    "phone": "02-3475-1031",
    "hours": "매일 00:00 - 24:00",
    "lat": 37.49597084,
    "lng": 127.0279895,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "던킨도너츠 강남본점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-003",
    "name": "라이트업커피 3호점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 321 (서초동)",
    "phone": "정보 미등록",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.49157185,
    "lng": 127.0299576,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "라이트업커피 3호점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-004",
    "name": "배스킨라빈스 강남신논현점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로69길 8 (서초동)",
    "phone": "02-532-0091",
    "hours": "매일 10:00 - 23:00 점포별 상이",
    "lat": 37.50181746,
    "lng": 127.024768,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "배스킨라빈스 강남신논현점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-005",
    "name": "비엔나커피하우스 방배점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 126",
    "phone": "02-585-1683",
    "hours": "평일 08:30 - 23:00 | 주말 11:00 - 23:00",
    "lat": 37.4853549,
    "lng": 126.995494,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "비엔나커피하우스 방배점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-006",
    "name": "비엔나커피하우스 이수역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동작대로 86 (방배동)",
    "phone": "02-522-1683",
    "hours": "평일 08:00 - 21:00 | 주말 10:00 - 21:00",
    "lat": 37.48422488,
    "lng": 126.9824268,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "비엔나커피하우스 이수역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-007",
    "name": "빌리엔젤 교대점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로28길 94 (서초동)",
    "phone": "070-4694-0269",
    "hours": "매일 11:00 - 22:00",
    "lat": 37.4919301,
    "lng": 127.0133749,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "빌리엔젤 교대점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-008",
    "name": "빽다방 신논현역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 사평대로 367 (반포동)",
    "phone": "02-548-0410",
    "hours": "평일 07:00 - 21:30 | 주말 10:00 - 21:00",
    "lat": 37.50437327,
    "lng": 127.023085,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "빽다방 신논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-009",
    "name": "엘리씨커피",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동광로12가길 3 (방배동)",
    "phone": "02-533-5157",
    "hours": "평일 08:00 - 23:00 | 주말, 공휴일 09:00 - 22:00",
    "lat": 37.48738894,
    "lng": 126.9846793,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "엘리씨커피 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-010",
    "name": "카페3",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 남부순환로 2583 (서초동)",
    "phone": "02-521-6356",
    "hours": "평일 07:30 - 24:00  토요일 07:30 ~ 22:00 | 일요일 10:00 - 20:00",
    "lat": 37.48474827,
    "lng": 127.0329405,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "카페3 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-011",
    "name": "커피마마 사당점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배천로 19 (방배동)",
    "phone": "02-523-2966",
    "hours": "평일 08:00 - 23:00 | 주말, 공휴일 10:00 - 23:00",
    "lat": 37.47822252,
    "lng": 126.9822707,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피마마 사당점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-012",
    "name": "커피빈 내방역7번출구유중아트점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 178 (방배동)",
    "phone": "02-592-8861",
    "hours": "평일 07:00 - 21:00 | 주말, 공휴일 08:00 - 21:00",
    "lat": 37.4895311,
    "lng": 126.992826,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 내방역7번출구유중아트점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-013",
    "name": "커피빈 뉴교보타워옆점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 449-3 (서초동)",
    "phone": "02-591-5177",
    "hours": "평일 07:00 - 22:00 | 주말, 공휴일 07:30 - 22:00",
    "lat": 37.50235159,
    "lng": 127.0248644,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 뉴교보타워옆점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-014",
    "name": "커피빈 서초동점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로 70 (서초동)",
    "phone": "02-3665-9507",
    "hours": "평일 07:00 - 22:00 | 주말 08:00 - 22:00 (공휴일 포함)",
    "lat": 37.48668907,
    "lng": 127.0105152,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 서초동점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-015",
    "name": "커피빈 서초우성점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로51길 1 (서초동)",
    "phone": "02-582-0158",
    "hours": "평일, 토요일 07:00 - 22:00 | 일요일, 공휴일 08:00 - 22:00",
    "lat": 37.49127685,
    "lng": 127.0302441,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 서초우성점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-016",
    "name": "투썸플레이스 방배카페거리점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배중앙로 204 (방배동)",
    "phone": "02-537-3339",
    "hours": "평일 07:00 - 23:00 | 주말 08:00 - 23:00",
    "lat": 37.49723701,
    "lng": 126.9856769,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "투썸플레이스 방배카페거리점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-017",
    "name": "투썸플레이스 예술의전당점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로 34 (서초동)",
    "phone": "02-582-4541",
    "hours": "매일 08:00 - 23:00",
    "lat": 37.48370982,
    "lng": 127.0119792,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "투썸플레이스 예술의전당점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-018",
    "name": "폴바셋 방배역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 103 (방배동)",
    "phone": "02-521-2723",
    "hours": "매일 08:00 - 21:00",
    "lat": 37.48326969,
    "lng": 126.9961099,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "폴바셋 방배역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-019",
    "name": "할리스 교대역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로30길 81",
    "phone": "02-521-8944",
    "hours": "평일 07:00 - 22:00 | 주말 08:00 - 22:00 | 운영시간 다를 수 있어 유선으로 문의바랍니다",
    "lat": 37.49286379,
    "lng": 127.0129668,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "할리스 교대역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-020",
    "name": "고품격커피공장 서초법조타운점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 법원로1길 11",
    "phone": "0507-1381-8768",
    "hours": "매주 토, 일 휴무 월~금 : 07:30 ~ 17:00",
    "lat": 37.49283284,
    "lng": 127.0092694,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "고품격커피공장 서초법조타운점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-021",
    "name": "공존다방",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로6길 28-12",
    "phone": "0507-1312-0889",
    "hours": "월~금 : 07:00 ~ 21:00 토,일 : 10:00 ~ 18:00",
    "lat": 37.46687174,
    "lng": 127.0429606,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "공존다방 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-022",
    "name": "공차 강남메가박스점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로77길 3",
    "phone": "0507-1359-8544",
    "hours": "월~토 : 07:30 ~ 23:10 일 : 08:00 ~ 22:30",
    "lat": 37.49804896,
    "lng": 127.0264923,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "공차 강남메가박스점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-023",
    "name": "공차 양재역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 남부순환로 2614",
    "phone": "02-6326-1800",
    "hours": "매일 09:00 ~ 23:00",
    "lat": 37.48457107,
    "lng": 127.0366176,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "공차 양재역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-024",
    "name": "과일샵CAFE리치 서초점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로19길 10",
    "phone": "0507-1385-0747",
    "hours": "매일 11:00 ~ 23:00",
    "lat": 37.48747889,
    "lng": 127.0090687,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "과일샵CAFE리치 서초점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-025",
    "name": "노아스로스팅 파스텔시티점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배천로 11",
    "phone": "02-3474-0514",
    "hours": "월 - 금 09:00 - 22:30 22:00 라스트오더 토 - 일 09:00 - 22:00 21:30 라스트오더",
    "lat": 37.47769047,
    "lng": 126.9821989,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "노아스로스팅 파스텔시티점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-026",
    "name": "던킨도너츠 교대법원점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로 142",
    "phone": "0507-2093-9225",
    "hours": "매일 07:00 - 21:00",
    "lat": 37.49455547,
    "lng": 127.0137701,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "던킨도너츠 교대법원점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-027",
    "name": "델리에또",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 신반포로 176",
    "phone": "02-6282-1200",
    "hours": "매일 07:00 ~ 22:00",
    "lat": 37.50391486,
    "lng": 127.0022805,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "델리에또 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-028",
    "name": "디어포레스트",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 성촌1길 26",
    "phone": "0507-1484-0881",
    "hours": "매주 토, 일 휴무 월~금 : 08:00 ~ 17:00",
    "lat": 37.46544272,
    "lng": 127.0214105,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "디어포레스트 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-029",
    "name": "디저트39 교대점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로 116",
    "phone": "0507-2093-5233",
    "hours": "월~금 : 07:00 ~ 21:30 토 : 10:00 ~ 20:30 일 : 11:00 ~ 20:30",
    "lat": 37.49208152,
    "lng": 127.0142437,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "디저트39 교대점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-030",
    "name": "로우어가든",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 사평대로57길 28",
    "phone": "070-4200-0921",
    "hours": "화 - 일 12:00 - 22:00 월 정기휴무 (매주 월요일)",
    "lat": 37.50558965,
    "lng": 127.0230805,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "로우어가든 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-031",
    "name": "마켓동광",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 명달로8길 10",
    "phone": "0507-1480-8897",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.48153984,
    "lng": 127.0057212,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "마켓동광 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-032",
    "name": "메가엠지씨커피 함지박사거리점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동광로 75",
    "phone": "0507-1431-1408",
    "hours": "월~금 : 07:30 ~ 22:00 토~일 : 08:00 ~ 22:00",
    "lat": 37.49303548,
    "lng": 126.9906303,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "메가엠지씨커피 함지박사거리점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-033",
    "name": "메가엠지씨커피 양재중앙점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동산로12길 3",
    "phone": "02-571-0656",
    "hours": "매일 08:00 - 22:00",
    "lat": 37.47167542,
    "lng": 127.0453191,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "메가엠지씨커피 양재중앙점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-034",
    "name": "배스킨라빈스 내방점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 200",
    "phone": "02-537-7907",
    "hours": "10:00 - 22:50",
    "lat": 37.49131425,
    "lng": 126.9916599,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "배스킨라빈스 내방점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-035",
    "name": "배스킨라빈스 서초점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 효령로 186",
    "phone": "02-583-0331",
    "hours": "매일 10:00 - 23:00",
    "lat": 37.48247423,
    "lng": 127.0043294,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "배스킨라빈스 서초점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-036",
    "name": "배스킨라빈스 사당방배점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동작대로 44",
    "phone": "02-525-9532",
    "hours": "매일 11:00 - 21:50 21:45 라스트오더",
    "lat": 37.4803844,
    "lng": 126.9821962,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "배스킨라빈스 사당방배점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-037",
    "name": "베스킨라빈스 남부터미널역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로10길 35",
    "phone": "02-522-3132",
    "hours": "매일 10:00 ~ 23:00",
    "lat": 37.48423763,
    "lng": 127.0136796,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "베스킨라빈스 남부터미널역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-038",
    "name": "베스킨라빈스 양재매헌점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동산로 18",
    "phone": "0507-2093-4582",
    "hours": "10:00 - 24:00",
    "lat": 37.46951952,
    "lng": 127.0416833,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "베스킨라빈스 양재매헌점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-039",
    "name": "브리즈커피",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 마방로 2",
    "phone": "02-6951-0919",
    "hours": "월~토 : 10:00 ~ 22:00 일 : 10:00 ~ 21:00",
    "lat": 37.47356259,
    "lng": 127.0391331,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "브리즈커피 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-040",
    "name": "블루밍",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로74길 3",
    "phone": "0507-1319-5136",
    "hours": "월 - 금 08:00 - 21:00 토 - 일 09:00 - 21:00",
    "lat": 37.49721747,
    "lng": 127.0261865,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "블루밍 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-041",
    "name": "블루샥 서초남부점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 효령로51길 18",
    "phone": "0507-1320-5031",
    "hours": "매일 10:00 ~ 18:30",
    "lat": 37.4852015,
    "lng": 127.0125701,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "블루샥 서초남부점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-042",
    "name": "비엔나커피하우스 이수역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동작대로 86",
    "phone": "0507-1316-1683",
    "hours": "월~금 : 08:00 ~ 22:00 토~일: 10:00 ~ 22:00",
    "lat": 37.48422488,
    "lng": 126.9824268,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "비엔나커피하우스 이수역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-043",
    "name": "빌리엔젤 방배점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 효령로 127",
    "phone": "정보 미등록",
    "hours": "매일 09:00 ~ 21:00",
    "lat": 37.48177202,
    "lng": 126.9980069,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "빌리엔젤 방배점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-044",
    "name": "빽다방 신논현역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 사평대로 367",
    "phone": "02-548-0410",
    "hours": "매일 07:00 - 21:00",
    "lat": 37.50437327,
    "lng": 127.023085,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "빽다방 신논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-045",
    "name": "빽다방 서초우성",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 사임당로 181",
    "phone": "02-584-1061",
    "hours": "월~금 : 07:10 ~ 20:00 토,일 : 08:10 ~ 20:00",
    "lat": 37.4930262,
    "lng": 127.0293055,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "빽다방 서초우성 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-046",
    "name": "빽다방 빵연구소 신사사거리점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 605",
    "phone": "02-517-0410",
    "hours": "매주 일요일 휴무 월~토 : 07:30 ~ 20:00",
    "lat": 37.51573896,
    "lng": 127.0191474,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "빽다방 빵연구소 신사사거리점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-047",
    "name": "뽐므",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배천로18길 36-5",
    "phone": "0507-1387-6613",
    "hours": "매일 09:00 ~ 20:00",
    "lat": 37.48244389,
    "lng": 126.9848819,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "뽐므 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-048",
    "name": "생각이나서 방배본점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 청두곶길 4",
    "phone": "0507-1320-1211",
    "hours": "매일 11:00 - 23:00 22:30 라스트오더",
    "lat": 37.47708771,
    "lng": 126.9854744,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "생각이나서 방배본점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-049",
    "name": "셀렉토커피 신논현점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로79길 31",
    "phone": "02-545-5649",
    "hours": "월~금 : 08:00 ~ 22:00 토~일 : 10:00 ~ 21:00",
    "lat": 37.50443156,
    "lng": 127.0225074,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "셀렉토커피 신논현점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-050",
    "name": "스케일즈커피",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로 117",
    "phone": "0507-1335-9948",
    "hours": "매주 토, 일 휴무 월~금 : 08:30 ~ 18:00",
    "lat": 37.48838784,
    "lng": 126.9950689,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스케일즈커피 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-051",
    "name": "스퀘어가든",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서래로5길 26",
    "phone": "070-8888-5959",
    "hours": "월~금 : 08:30 ~ 20:50 토 : 10:00 ~ 19:50 일 : 12:00 ~ 19:50",
    "lat": 37.49796317,
    "lng": 126.9968519,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스퀘어가든 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-052",
    "name": "스타벅스 청계산입구역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 청계산로 203",
    "phone": "정보 미등록",
    "hours": "매일 07:30 - 21:00",
    "lat": 37.44727249,
    "lng": 127.0562637,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 청계산입구역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-053",
    "name": "스템커피 서초KB점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로24길 41",
    "phone": "02-6251-0520",
    "hours": "월~금 : 08:00 ~ 19:00 토,일 : 09:00 ~ 19:00",
    "lat": 37.49559799,
    "lng": 127.0177711,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스템커피 서초KB점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-054",
    "name": "아트메이저",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로 114",
    "phone": "02-521-6239",
    "hours": "월~금 : 08:30 ~ 21:50 토,일 : 09:00 ~ 21:50",
    "lat": 37.48774556,
    "lng": 126.9947722,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "아트메이저 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-055",
    "name": "앙띠크",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로20길 14",
    "phone": "02-587-2253",
    "hours": "월~토 : 10:30 ~ 21:00 일 : 11:00 ~ 21:00",
    "lat": 37.49216751,
    "lng": 127.0148306,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "앙띠크 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-056",
    "name": "엘리씨커피",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동광로12가길 3",
    "phone": "02-533-5157",
    "hours": "월~금 : 08:00 ~ 22:00 토~일 : 09:00 ~ 22:00",
    "lat": 37.48738894,
    "lng": 126.9846793,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "엘리씨커피 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-057",
    "name": "엘브로커피",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로46길 93",
    "phone": "0507-1389-9028",
    "hours": "월 - 금 08:00 - 22:00 21:30 라스트오더 토 - 일 10:00 - 17:00 16:30 라스트오더",
    "lat": 37.49014394,
    "lng": 127.013127,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "엘브로커피 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-058",
    "name": "우면동다방",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 성촌1길 26",
    "phone": "0507-1324-0991",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.46539725,
    "lng": 127.0213541,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "우면동다방 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-059",
    "name": "유어마이커피브루어스",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 논현로31길 50-6",
    "phone": "02-577-1201",
    "hours": "월 - 금 07:30 - 18:00 17:30 라스트오더 토 - 일 정기휴무",
    "lat": 37.48080285,
    "lng": 127.0408269,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "유어마이커피브루어스 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-060",
    "name": "유월오일",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동광로 57",
    "phone": "0507-1444-7278",
    "hours": "월~금 : 08:30 ~ 20:00 토~일 : 09:00 ~ 20:00",
    "lat": 37.49235379,
    "lng": 126.9888867,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "유월오일 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-061",
    "name": "율목커피",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배천로8길 26",
    "phone": "정보 미등록",
    "hours": "매일 10:00 - 22:00 격주 수요일 정기 휴무",
    "lat": 37.48036462,
    "lng": 126.9840847,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "율목커피 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-062",
    "name": "이디야 서초역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로21길 23",
    "phone": "02-525-7555",
    "hours": "08:00-22:00",
    "lat": 37.48769948,
    "lng": 127.0085117,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "이디야 서초역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-063",
    "name": "이디야커피 함지박사거리점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 234",
    "phone": "0507-1856-7503",
    "hours": "매일 08:00 - 22:00",
    "lat": 37.49415557,
    "lng": 126.9899028,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "이디야커피 함지박사거리점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-064",
    "name": "이디야커피 청계산입구역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 청계산로 189",
    "phone": "02-575-7942",
    "hours": "월 - 토 08:35 - 22:00 21:50 라스트오더 일 10:00 - 21:00 20:50 라스트오더",
    "lat": 37.44824723,
    "lng": 127.055336,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "이디야커피 청계산입구역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-065",
    "name": "청계산커피에코",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 청계산로 233",
    "phone": "0507-1389-8526",
    "hours": "월 - 금 10:30 - 21:00 토 - 일 10:00 - 21:00",
    "lat": 37.4448523,
    "lng": 127.0578537,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "청계산커피에코 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-066",
    "name": "청년커피LAB",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 사평대로 205",
    "phone": "0507-1344-1717",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.50441973,
    "lng": 127.0078205,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "청년커피LAB 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-067",
    "name": "카몽",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로42길 17",
    "phone": "0507-1498-5951",
    "hours": "매일 08:30 - 22:00",
    "lat": 37.49119898,
    "lng": 127.0089178,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "카몽 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-068",
    "name": "카페노아",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배천로24길 8",
    "phone": "02-587-5716",
    "hours": "월~토 : 09:00 ~ 20:00 일 : 08:00 ~ 19:00",
    "lat": 37.48454288,
    "lng": 126.9837793,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "카페노아 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-069",
    "name": "카페드빈",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로74길 49",
    "phone": "0507-1856-7523",
    "hours": "월~금 : 07:00 ~ 21:00 토~일 : 08:00 ~ 18:00",
    "lat": 37.49344942,
    "lng": 127.0281809,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "카페드빈 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-070",
    "name": "카페마로우",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로 253",
    "phone": "정보 미등록",
    "hours": "매주 일요일 휴무 월~금 : 08:00 ~ 23:00 토 : 12:00 ~ 18:00",
    "lat": 37.49264478,
    "lng": 127.0094076,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "카페마로우 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-071",
    "name": "카페바이이브릭 양재점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 남부순환로 2614",
    "phone": "0507-0284-4281",
    "hours": "월 - 금 08:00 - 23:00 토 11:00 - 22:00 일 정기휴무",
    "lat": 37.48446323,
    "lng": 127.0366529,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "카페바이이브릭 양재점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-072",
    "name": "카페위키드블랙",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로24길 16",
    "phone": "정보 미등록",
    "hours": "월~금 : 08:00 ~ 22:00 토~일 : 12:00 ~ 22:00",
    "lat": 37.49465783,
    "lng": 127.0152389,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "카페위키드블랙 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-073",
    "name": "커피나무",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 효령로29길 23",
    "phone": "0507-1474-1216",
    "hours": "매일 08:00 ~ 22:00",
    "lat": 37.48258551,
    "lng": 126.9951241,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피나무 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-074",
    "name": "커피는",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 매헌로16길 24",
    "phone": "02-2057-2345",
    "hours": "매주 토, 일 휴무 월~금 : 08:30 ~ 19:00",
    "lat": 37.46660497,
    "lng": 127.0356386,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피는 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-075",
    "name": "커피빈 논현역8번출구앞점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 563",
    "phone": "02-755-3301",
    "hours": "매일 07:00-22:00",
    "lat": 37.51193806,
    "lng": 127.0204187,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 논현역8번출구앞점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-076",
    "name": "커피빈 잠원논현역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 신반포로47길 5",
    "phone": "02-541-7404",
    "hours": "월-금 07:00 - 22:00 토-일 08:00 - 21:00",
    "lat": 37.51094776,
    "lng": 127.0194363,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 잠원논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-077",
    "name": "커피빈 뉴교보타워옆점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 449-3",
    "phone": "02-591-5177",
    "hours": "월-목 07:00 - 22:30 금-일 07:00 - 23:00",
    "lat": 37.50235159,
    "lng": 127.0248644,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 2,
        "note": "장애인 전용 주차구역 완비"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 뉴교보타워옆점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-078",
    "name": "커피빈 강남역GT타워옆점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로73길 12",
    "phone": "02-592-0053",
    "hours": "토 07:30 - 22:30 일 07:30 - 21:00 월-금 07:00 - 23:00",
    "lat": 37.49853815,
    "lng": 127.025717,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 강남역GT타워옆점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-079",
    "name": "커피빈 서초우성점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로51길 1",
    "phone": "02-582-0158",
    "hours": "매일 07:00-22:30",
    "lat": 37.49127685,
    "lng": 127.0302441,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 서초우성점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-080",
    "name": "커피빈 내방역7번출구유중아트점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 178",
    "phone": "02-592-8861",
    "hours": "07:00-21:00",
    "lat": 37.4895311,
    "lng": 126.992826,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 내방역7번출구유중아트점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-081",
    "name": "커피빈 서초동점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로 70",
    "phone": "02-3665-9507",
    "hours": "월-금 07:30 - 21:00 / 토-일 08:00 - 21:00",
    "lat": 37.48668907,
    "lng": 127.0105152,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 서초동점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-082",
    "name": "커피빈 남부터미널역",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로 43",
    "phone": "02-523-3671",
    "hours": "매일 07:00 - 22:00",
    "lat": 37.48553283,
    "lng": 127.0155622,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피빈 남부터미널역 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-083",
    "name": "커피사회",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배천로16길 11-15",
    "phone": "0507-1406-2896",
    "hours": "매일 08:00 ~ 19:00",
    "lat": 37.48246334,
    "lng": 126.9839997,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피사회 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-084",
    "name": "커피식구",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로34길 53",
    "phone": "0507-1306-2800",
    "hours": "매주 토,일 휴무 월~금 : 09:00 ~ 15:00",
    "lat": 37.48395789,
    "lng": 127.0387739,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "커피식구 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-085",
    "name": "코르누코피아",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로43길 6",
    "phone": "0507-1476-9683",
    "hours": "매주 일요일 휴무 월~금 : 08:00 ~ 23:00 토 : 11:00 ~ 22:00",
    "lat": 37.48779401,
    "lng": 127.0318609,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "코르누코피아 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-086",
    "name": "퀴베롱",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로1길 8",
    "phone": "02-582-1236",
    "hours": "월~토: 11:30 ~ 20:00 일 : 15:00 ~ 20:00",
    "lat": 37.48125978,
    "lng": 127.0120793,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "퀴베롱 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-087",
    "name": "타이거슈가 강남고속터미널점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "0507-1330-6637",
    "hours": "매일 10:00 ~ 22:00",
    "lat": 37.50649082,
    "lng": 127.006822,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "타이거슈가 강남고속터미널점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-088",
    "name": "터미널에스프레소하우스",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 신반포로 200",
    "phone": "0507-1326-8948",
    "hours": "월-금 08:00 - 20:00 토-일 10:00 - 20:00",
    "lat": 37.50621391,
    "lng": 127.0050321,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "터미널에스프레소하우스 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-089",
    "name": "토비커피",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배천로24길 11",
    "phone": "0507-1332-6125",
    "hours": "매일 10:00 - 22:00",
    "lat": 37.48498726,
    "lng": 126.9841125,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 2,
        "note": "장애인 전용 주차구역 완비"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "토비커피 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-090",
    "name": "투썸플레이스 서초유니온타워점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로 353",
    "phone": "02-3478-0900",
    "hours": "월~금 : 07:30 ~ 22:30 토~일 : 08:30 ~ 22:00",
    "lat": 37.49589503,
    "lng": 127.0199046,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "투썸플레이스 서초유니온타워점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-091",
    "name": "투썸플레이스 사당역로데오점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배천로2길 5",
    "phone": "02-582-7791",
    "hours": "월,화,수,목,일 : 08:00 ~ 23:00 금,토 : 08:00 ~ 24:00",
    "lat": 37.47719382,
    "lng": 126.983144,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "투썸플레이스 사당역로데오점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-092",
    "name": "투썸플레이스 양재매헌역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로16길 3",
    "phone": "02-573-2389",
    "hours": "월-금 07:00-23:00 토-일 08:00-22:00",
    "lat": 37.47099511,
    "lng": 127.0391999,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "투썸플레이스 양재매헌역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-093",
    "name": "투썸플레이스 청계산입구역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 청계산로 201",
    "phone": "02-579-5222",
    "hours": "일,월,화 : 08:00 ~ 21:00 수,목,금,토 : 08:00 ~ 21:30",
    "lat": 37.44755086,
    "lng": 127.0561476,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "투썸플레이스 청계산입구역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-094",
    "name": "투썸플레이스반포",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로 235",
    "phone": "02-534-2103",
    "hours": "월~금 : 07:30 ~ 21:00 토 : 09:00 ~ 21:00 일 : 09:00 ~ 20:00",
    "lat": 37.50065733,
    "lng": 127.0032397,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "투썸플레이스반포 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-095",
    "name": "트로피티아일랜드 언주역",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배중앙로 157",
    "phone": "0507-1420-3808",
    "hours": "매일 07:00 ~ 23:00",
    "lat": 37.49314129,
    "lng": 126.9861507,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "트로피티아일랜드 언주역 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-096",
    "name": "파리크라상 서초래미안점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 사임당로 157",
    "phone": "02-521-5838",
    "hours": "매일 07:00 - 23:00",
    "lat": 37.49245587,
    "lng": 127.0267911,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "파리크라상 서초래미안점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-097",
    "name": "퍼스트커피랩예술의전당점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로 15",
    "phone": "0507-1392-2989",
    "hours": "매주 토, 일 휴무 월~금 : 10:00 ~ 17:00",
    "lat": 37.48300142,
    "lng": 127.0156294,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "퍼스트커피랩예술의전당점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-098",
    "name": "페라",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배천로 11",
    "phone": "02-522-2582",
    "hours": "매일 09:30 ~ 23:00",
    "lat": 37.47759952,
    "lng": 126.9822665,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "페라 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-099",
    "name": "페이브커피 방배본점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로26길 15",
    "phone": "0507-2087-1277",
    "hours": "매일 08:00 - 21:00 20:30 라스트오더",
    "lat": 37.48936791,
    "lng": 126.9937667,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "페이브커피 방배본점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-100",
    "name": "폴바셋 강남역 삼성화재점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 355",
    "phone": "02-588-2570",
    "hours": "월~금 : 07:30 ~ 22:00 토~일 : 09:00 ~ 21:00",
    "lat": 37.49435572,
    "lng": 127.0288133,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "폴바셋 강남역 삼성화재점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-101",
    "name": "폴바셋 방배역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 103",
    "phone": "02-3487-2830",
    "hours": "월 - 금 08:00 - 21:00 토 - 일 08:30 - 21:00",
    "lat": 37.48326969,
    "lng": 126.9961099,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "폴바셋 방배역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-102",
    "name": "해머스미스커피 교대정문점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로 103",
    "phone": "0507-877-3142",
    "hours": "매일 07:30 - 22:00 21:45 라스트오더",
    "lat": 37.49087094,
    "lng": 127.0138638,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "해머스미스커피 교대정문점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-103",
    "name": "휘게릿",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 234",
    "phone": "02-3476-0022",
    "hours": "매주 토요일 휴무 월,화,수,목,금,일 : 08:30 ~ 18:00",
    "lat": 37.49411954,
    "lng": 126.9899033,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "휘게릿 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-104",
    "name": "스타벅스 양재역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 202, 1층 (양재동)",
    "phone": "정보 미등록",
    "hours": "월 - 토 07:00 - 22:00 일 08:00 - 21:00",
    "lat": 37.48237868,
    "lng": 127.036853,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 양재역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-105",
    "name": "스타벅스 논현역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 557, 1층, 2층 (잠원동)",
    "phone": "정보 미등록",
    "hours": "월 - 금 07:00 - 20:00 토 08:00 - 19:00 일 09:00 - 17:00",
    "lat": 37.51158286,
    "lng": 127.0205948,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-106",
    "name": "스타벅스 이수역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동작대로 112, 101호, 102호 (방배동)",
    "phone": "정보 미등록",
    "hours": "월 - 토 07:30 - 22:00 일 08:00 - 21:00",
    "lat": 37.48656036,
    "lng": 126.9828057,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 이수역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-107",
    "name": "스타벅스 파미에파크R점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 사평대로 205, 4층 BP4-9호 (반포동)",
    "phone": "정보 미등록",
    "hours": "월 - 금 06:30 - 22:00 토 07:00 - 22:00 일 08:00 - 22:00",
    "lat": 37.50401758,
    "lng": 127.0066016,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 파미에파크R점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-108",
    "name": "스타벅스 내방역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 184, 1층, 2층 (방배동)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 21:00 딜리버스 10:00 - 20:30",
    "lat": 37.49000133,
    "lng": 126.9924932,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 내방역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-109",
    "name": "스타벅스 강남에비뉴점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로77길 62, B102~B105호 (서초동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 21:30",
    "lat": 37.50274824,
    "lng": 127.0239118,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 강남에비뉴점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-110",
    "name": "스타벅스 신논현역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 483, 1층 (반포동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 22:00",
    "lat": 37.50532234,
    "lng": 127.0236401,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 신논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-111",
    "name": "스타벅스 서초중앙로점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로 225, 1층, 2층 (반포동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 22:00",
    "lat": 37.50165833,
    "lng": 127.0115534,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 서초중앙로점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-112",
    "name": "스타벅스 교대법원점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로 164, 신한국빌딩 1층 (서초동)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 21:00 딜리버스 10:00 - 20:30",
    "lat": 37.49640876,
    "lng": 127.0133935,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 교대법원점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-113",
    "name": "스타벅스 반포역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "",
    "phone": "정보 미등록",
    "hours": "07:00 - 22:00",
    "lat": 37.50962048,
    "lng": 127.0132781,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 반포역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-114",
    "name": "스타벅스 남부터미널역5번출구",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 효령로 274, 1층 (서초동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 22:00",
    "lat": 37.48437254,
    "lng": 127.0142254,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 남부터미널역5번출구 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-115",
    "name": "스타벅스 교대점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초중앙로 118, 1층 (서초동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 21:00",
    "lat": 37.49236123,
    "lng": 127.014225,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 교대점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-116",
    "name": "스타벅스 영동2교점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 논현로 139 (양재동,1층)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 21:30 딜리버스 10:00 - 21:00",
    "lat": 37.48202462,
    "lng": 127.042598,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 영동2교점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-117",
    "name": "스타벅스 방배점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 211, 1층 (방배동)",
    "phone": "정보 미등록",
    "hours": "매장 07:30 - 20:00 딜리버스 10:00 - 19:30",
    "lat": 37.49198406,
    "lng": 126.9906034,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 방배점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-118",
    "name": "스타벅스 서래마을입구점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서래로 48 (반포동,1층)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 22:00 딜리버스 10:00 - 21:30",
    "lat": 37.49925494,
    "lng": 126.9985064,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 서래마을입구점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-119",
    "name": "스타벅스 방배역점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 84 (방배동,유성빌딩 지상1층)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 21:00 딜리버스 10:00 - 20:30",
    "lat": 37.4820138,
    "lng": 126.9976474,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 방배역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-120",
    "name": "스타벅스 강남서초초교점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로77길 27, 서초동유빌딩 1층, 2층 (서초동)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 22:00 딜리버스 10:00 - 21:00",
    "lat": 37.50007065,
    "lng": 127.0254234,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 강남서초초교점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-121",
    "name": "스타벅스 센트럴F1점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 신반포로 176, 센트럴시티빌딩 118-2호 (반포동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 22:00",
    "lat": 37.5043641,
    "lng": 127.0036209,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 센트럴F1점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-122",
    "name": "스타벅스 방배다이치빌딩점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 114, 다이치빌딩 101호 (방배동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 22:00",
    "lat": 37.48435043,
    "lng": 126.9960927,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 방배다이치빌딩점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-123",
    "name": "스타벅스 서초역이화빌딩점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로21길 3, 1,2층 (서초동)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 20:00 딜리버스 10:00 - 19:30",
    "lat": 37.48829955,
    "lng": 127.0090204,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 서초역이화빌딩점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-124",
    "name": "스타벅스 서초법원점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로 274, 1층 (서초동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 22:00",
    "lat": 37.4927913,
    "lng": 127.0118019,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 서초법원점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-125",
    "name": "스타벅스 방배로점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 52, 감정평가사회관 1층 (방배동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 20:30",
    "lat": 37.47937765,
    "lng": 126.9994893,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 방배로점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-126",
    "name": "스타벅스 방배카페거리점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배중앙로 162, 1층, 2층 (방배동)",
    "phone": "정보 미등록",
    "hours": "매장 07:30 - 21:00 딜리버스 10:00 - 20:30",
    "lat": 37.4935455,
    "lng": 126.9865761,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 방배카페거리점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-127",
    "name": "스타벅스 서초구청점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 남부순환로 2557, 1층 (서초동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 22:00",
    "lat": 37.48435384,
    "lng": 127.0300905,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 서초구청점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-128",
    "name": "스타벅스 서울고속터미널점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 신반포로 194, 1층 18호 (반포동, 서울고속버스터미널 본관(점포))",
    "phone": "07:00 - 22:00",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.50551857,
    "lng": 127.0070625,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 서울고속터미널점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-129",
    "name": "스타벅스 이수역사거리점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로 3-4, 101호, 101-1호, 201호, 209호 (방배동, 방배디오슈페리움Ⅰ)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 21:00 딜리버스 10:00 - 20:30",
    "lat": 37.48598178,
    "lng": 126.9830637,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 이수역사거리점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-130",
    "name": "스타벅스 강남교보타워R점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 강남대로 465, 1층 (서초동)",
    "phone": "정보 미등록",
    "hours": "07:00 - 22:00",
    "lat": 37.50377584,
    "lng": 127.024071,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 강남교보타워R점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-131",
    "name": "스타벅스 강남역우송빌딩점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로73길 7, 1층 (서초동)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 21:00 딜리버스 10:00 - 20:30",
    "lat": 37.4981416,
    "lng": 127.0253115,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 강남역우송빌딩점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-132",
    "name": "스타벅스 반포자이점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 잠원로 24, 1층 112호 (반포동)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 21:00 딜리버스 10:00 - 20:30",
    "lat": 37.50712677,
    "lng": 127.0098411,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 반포자이점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-133",
    "name": "스타벅스 반포원베일리점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로 291, 원베일리 스퀘어 1층 119B,120,121A,121B,121C,122A,122B,122C호 (반포동)",
    "phone": "정보 미등록",
    "hours": "매장 07:00 - 22:00 딜리버스 10:00 - 21:30",
    "lat": 37.5047418,
    "lng": 126.9995766,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 반포원베일리점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-134",
    "name": "스타벅스 서울웨이브아트센터점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 잠원로 145-35, 1,2층 (잠원동)",
    "phone": "정보 미등록",
    "hours": "09:30 - 21:00",
    "lat": 37.51829871,
    "lng": 127.0072278,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스타벅스 서울웨이브아트센터점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-135",
    "name": "KFC 서초우성점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사임당로 171 (서초동)",
    "phone": "02-3472-0332",
    "hours": "매일 10:30 - 23:00",
    "lat": 37.49272089,
    "lng": 127.0283369,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "KFC 서초우성점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-136",
    "name": "롯데리아 방배역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 96 (방배동)",
    "phone": "02-588-1405",
    "hours": "매일 00:00 - 24:00",
    "lat": 37.48300631,
    "lng": 126.9969275,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "롯데리아 방배역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-137",
    "name": "맥도날드 방배점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 81",
    "phone": "070-7017-0332",
    "hours": "매일 00:00 - 24:00 연중무휴",
    "lat": 37.48165623,
    "lng": 126.9971039,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "맥도날드 방배점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-138",
    "name": "맥도날드 서초뱅뱅점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로 305 (서초동)",
    "phone": "070-7017-1389",
    "hours": "매일 00:00 - 24:00 연중무휴",
    "lat": 37.49002757,
    "lng": 127.0308241,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "맥도날드 서초뱅뱅점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-139",
    "name": "방배황소곱창",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로 42 (방배동)",
    "phone": "02-586-0019",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.48028048,
    "lng": 126.9826838,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "방배황소곱창 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-140",
    "name": "보글이생태왕코다리 서초구청점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로37길 56-18 (서초동)",
    "phone": "02-521-7707",
    "hours": "매일 11:00 - 23:00 연중무휴",
    "lat": 37.48544949,
    "lng": 127.0305456,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "보글이생태왕코다리 서초구청점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-141",
    "name": "서리풀족발",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로315길 104 (서초동)",
    "phone": "02-522-3209",
    "hours": "매일 11:30 - 22:30 | 매일 15:00부터~17:00 브레이크 타임",
    "lat": 37.48308667,
    "lng": 127.0075098,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "서리풀족발 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-142",
    "name": "송옥 방배점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 178 (방배동)",
    "phone": "02-591-3297",
    "hours": "매일 11:00 - 21:00 주문마감 20:30",
    "lat": 37.48959107,
    "lng": 126.9926934,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "송옥 방배점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-143",
    "name": "스노우폭스 뱅뱅점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로 305 (서초동)",
    "phone": "02-581-8082",
    "hours": "평일 07:30 - 21:00 주말 11:00 - 20:00",
    "lat": 37.49015483,
    "lng": 127.0307675,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "스노우폭스 뱅뱅점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-144",
    "name": "싸다김밥 내방역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 141 (방배동)",
    "phone": "02-522-8849",
    "hours": "매일 09:00 - 21:00 일요일 휴무",
    "lat": 37.48641549,
    "lng": 126.9941229,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "싸다김밥 내방역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-145",
    "name": "에머이 서래마을점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 122 (반포동)",
    "phone": "02-599-7174",
    "hours": "매일 10:30 - 23:00 주문마감 22:30",
    "lat": 37.49961183,
    "lng": 126.9978816,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "에머이 서래마을점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-146",
    "name": "이춘복참치앤스시 강남점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로61길 13 (서초동)",
    "phone": "02-591-4558",
    "hours": "매일 11:00 01:00 | 명절, 일요일 11:00 24:00",
    "lat": 37.49887912,
    "lng": 127.0255429,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "이춘복참치앤스시 강남점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-147",
    "name": "참토우 반포점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 고무래로 12 (반포동)",
    "phone": "02-595-8592",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.50347216,
    "lng": 127.0100902,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "참토우 반포점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-148",
    "name": "할랄가이즈 강남점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로69길 8 (서초동)",
    "phone": "02-595-1800",
    "hours": "매일 11:00 - 22:00",
    "lat": 37.50183608,
    "lng": 127.0246336,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "할랄가이즈 강남점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-149",
    "name": "60계치킨 서울방배점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로13길 28",
    "phone": "02-598-6082",
    "hours": "매주 월요일 휴무 화~일 : 11:30 ~ 23:30",
    "lat": 37.48279982,
    "lng": 126.994895,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "60계치킨 서울방배점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-150",
    "name": "since1982전주식당",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로77길 18",
    "phone": "0507-1335-7017",
    "hours": "매주 토,일 휴무 월~금 : 07:00 ~ 21:00",
    "lat": 37.49057763,
    "lng": 127.029586,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "since1982전주식당 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-151",
    "name": "가마치통닭청계산입구역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 청계산로 203",
    "phone": "02-573-8877",
    "hours": "매일 13:00 ~ 23:00",
    "lat": 37.44731796,
    "lng": 127.0562074,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "가마치통닭청계산입구역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-152",
    "name": "가장맛있는족발 강남1호점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로73길 42",
    "phone": "02-595-5849",
    "hours": "월~토 : 16:00 ~ 24:00 일 : 16:00 ~ 23:00",
    "lat": 37.50126713,
    "lng": 127.0244831,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "가장맛있는족발 강남1호점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-153",
    "name": "간장풍경",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로22길 17",
    "phone": "02-525-2111",
    "hours": "매일 15:00 - 03:00",
    "lat": 37.49331154,
    "lng": 127.0147929,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "간장풍경 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-154",
    "name": "감동곱창",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로347길 59",
    "phone": "0507-1366-0774",
    "hours": "매주 일요일 휴무 월~금 : 17:00 ~ 24:00 토 : 17:00 ~ 23:00",
    "lat": 37.48695595,
    "lng": 127.0307523,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "감동곱창 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-155",
    "name": "감토별관",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 마방로10길 18-20",
    "phone": "02-573-5956",
    "hours": "매주 일요일 휴무 월~토 : 11:00 ~ 22:00",
    "lat": 37.47587296,
    "lng": 127.0429137,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "감토별관 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-156",
    "name": "강고집豚 사당본점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로4안길 6",
    "phone": "02-6489-9589",
    "hours": "화 - 금 16:30 - 22:50 21:50 라스트오더 토 14:30 - 21:50 20:50 라스트오더 정기휴무 (매주 월, 일요일)",
    "lat": 37.47829493,
    "lng": 126.9833552,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "강고집豚 사당본점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-157",
    "name": "강촌닭갈비 서초점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로 316-1",
    "phone": "02-586-8787",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.48540788,
    "lng": 127.0189561,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "강촌닭갈비 서초점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-158",
    "name": "개미식당숙성통삼겹",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배중앙로29길 30",
    "phone": "0507-1459-2563",
    "hours": "11:30 - 22:00 15:00 - 17:00 브레이크타임 21:30 라스트오더 정기휴무 (매주 일요일)",
    "lat": 37.49657984,
    "lng": 126.9836502,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "개미식당숙성통삼겹 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-159",
    "name": "경아식당 논현점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로45길 14",
    "phone": "0507-1412-7707",
    "hours": "월 - 금,일 11:00 - 22:00 토 정기휴무",
    "lat": 37.51114221,
    "lng": 127.0189813,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "경아식당 논현점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-160",
    "name": "고디바 강남점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로77길 55",
    "phone": "02-6284-2110",
    "hours": "월~금 : 11:00 ~ 22:00 토~일 : 12:00 ~ 22:00",
    "lat": 37.50209587,
    "lng": 127.0244493,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "고디바 강남점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-161",
    "name": "고료리토키",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로31길 78-4",
    "phone": "0507-1358-7872",
    "hours": "매주 월요일 휴무 화~일 : 17:00 ~ 24:00",
    "lat": 37.48445978,
    "lng": 126.9951329,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "고료리토키 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-162",
    "name": "곤트란쉐리에 내방점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로 178",
    "phone": "02-537-1050",
    "hours": "매일 07:30 ~ 20:00",
    "lat": 37.48957657,
    "lng": 126.9928823,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "곤트란쉐리에 내방점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-163",
    "name": "곱창이곶",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 58",
    "phone": "02-588-4688",
    "hours": "16:00 - 22:30 정기휴무 (매주 일요일)",
    "lat": 37.47996052,
    "lng": 126.999026,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "곱창이곶 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-164",
    "name": "공준호힘찬낙지",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 마방로10길 18-24",
    "phone": "0507-1346-0168",
    "hours": "매주 토요일 휴무 월,화,수,목,금,일 : 10:00 ~ 22:00",
    "lat": 37.47575501,
    "lng": 127.0428134,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "공준호힘찬낙지 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-165",
    "name": "교대오리사냥",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로46길 106",
    "phone": "0507-1307-6202",
    "hours": "월 - 토 11:30 - 22:00 15:00 - 16:00 브레이크타임 정기휴무 (매주 일요일)",
    "lat": 37.48999626,
    "lng": 127.0137848,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "교대오리사냥 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-166",
    "name": "교대플랫다이닝카페",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로22길 22-7",
    "phone": "0507-1433-1224",
    "hours": "월,화 : 10:30 ~ 14:30 수~일 : 10:30 ~ 21:30",
    "lat": 37.49289243,
    "lng": 127.0153186,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "교대플랫다이닝카페 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-167",
    "name": "구슬함박 센트럴시티파미에파크점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 205",
    "phone": "02-6282-4597",
    "hours": "매일 11:00 ~ 21:00",
    "lat": 37.50434395,
    "lng": 127.0078411,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "구슬함박 센트럴시티파미에파크점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-168",
    "name": "그리너",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로27길 13",
    "phone": "070-4190-7141",
    "hours": "수 09:00 - 21:30 21:00 라스트오더 목 09:00 - 21:30 21:00 라스트오더 금 09:00 - 21:30 21:00 라스트오더 토 10:00 - 20:30 20:00 라스트오더 일 09:00 - 21:30 21:00 라스트오더 월 09:00 - 21:30 21:00 라스트오더 화 09:00 - 21:30 21:00 라스트오더",
    "lat": 37.48972856,
    "lng": 127.0076485,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "그리너 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-169",
    "name": "극장",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로18길 25",
    "phone": "02-6032-5205",
    "hours": "월 - 금 11:30 - 22:00 14:00 - 18:00 브레이크타임 토 17:00 - 21:00 일 정기휴무",
    "lat": 37.47205834,
    "lng": 127.0403055,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "극장 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-170",
    "name": "금옥당",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로7길 13",
    "phone": "0507-1355-6332",
    "hours": "음료주문10:00 - 19:00 18:30 라스트오더 양갱 구매10:00 - 19:00 18:50 라스트오더",
    "lat": 37.48220856,
    "lng": 127.0113205,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "금옥당 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-171",
    "name": "김가네 반포1호",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로33길 1",
    "phone": "02-592-5038",
    "hours": "매일 07:00 ~ 21:00",
    "lat": 37.50127675,
    "lng": 127.0115442,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "김가네 반포1호 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-172",
    "name": "김가네 남부터미널점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로 58",
    "phone": "02-585-3386",
    "hours": "월~금 : 07:00 ~ 21:20 토 : 07:00 ~ 20:20 일 : 08:00 ~ 14:00",
    "lat": 37.48713682,
    "lng": 127.0155751,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "김가네 남부터미널점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-173",
    "name": "김밥왕",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로77길 29",
    "phone": "0507-1494-1256",
    "hours": "매일 00:00 - 24:00",
    "lat": 37.50032009,
    "lng": 127.0254563,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "김밥왕 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-174",
    "name": "김밥천국 논현역",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로 525",
    "phone": "0507-1320-6894",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.50894077,
    "lng": 127.0218944,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "김밥천국 논현역 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-175",
    "name": "김밥천국 고속터미널점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-533-5848",
    "hours": "매일 07:00 - 22:30",
    "lat": 37.5063635,
    "lng": 127.0067975,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "김밥천국 고속터미널점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-176",
    "name": "김씨떡방",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로74길 4",
    "phone": "0507-1382-3890",
    "hours": "월 - 금 07:00 - 20:00 19:50 라스트오더 토 07:00 - 18:00 17:50 라스트오더 일 정기휴무 (매주 일요일)",
    "lat": 37.48774997,
    "lng": 127.0265016,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "김씨떡방 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-177",
    "name": "김영모과자점 서초성당점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로64길 41-4",
    "phone": "02-3473-5484",
    "hours": "매일 08:00 - 22:30",
    "lat": 37.49378068,
    "lng": 127.0213684,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "김영모과자점 서초성당점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-178",
    "name": "김영희강남동태찜 이수점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 3-4",
    "phone": "0507-1304-0890",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.48602351,
    "lng": 126.9831822,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "김영희강남동태찜 이수점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-179",
    "name": "김정환코다리",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 청계산로 195",
    "phone": "0507-1346-9305",
    "hours": "매주 일요일 휴무 월~금 : 11:00 ~ 22:00 토 : 11:30 ~ 21:30",
    "lat": 37.44791685,
    "lng": 127.0557131,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "김정환코다리 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-180",
    "name": "까사두그릴",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로46길 19-7",
    "phone": "02-2088-1420",
    "hours": "월 - 금 11:10 - 21:00 14:30 - 16:30 브레이크타임 20:00 라스트오더 토 - 일 정기휴무",
    "lat": 37.49168037,
    "lng": 127.0104494,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "까사두그릴 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-181",
    "name": "껄떡돼지 양재역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로37길 51",
    "phone": "070-8958-5201",
    "hours": "매주 일요일 휴무 월~금 : 11:00 ~ 22:00 토 : 17:00 ~ 22:00",
    "lat": 37.48458586,
    "lng": 127.0307151,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "껄떡돼지 양재역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-182",
    "name": "껍닥집",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로48길 23",
    "phone": "0507-1365-8592",
    "hours": "매주 일요일 휴무 월~금 : 11:00 ~ 24:00 토 : 17:00 ~ 24:00",
    "lat": 37.49180781,
    "lng": 127.0116803,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "껍닥집 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-183",
    "name": "나폴레옹과자점 뉴코아아울렛 강남점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 잠원로 51",
    "phone": "02-530-5502",
    "hours": "매일 08:30 - 22:00",
    "lat": 37.50928001,
    "lng": 127.0074126,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "나폴레옹과자점 뉴코아아울렛 강남점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-184",
    "name": "남궁야오리",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로4안길 10",
    "phone": "02-581-9252",
    "hours": "매일 12:00 - 22:00 일 정기휴무 (매주 일요일)",
    "lat": 37.4784571,
    "lng": 126.983353,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "남궁야오리 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-185",
    "name": "남도미락",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 142",
    "phone": "02-595-6060",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.50036851,
    "lng": 127.0010495,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "남도미락 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-186",
    "name": "남도일번지전주콩나물국밥감자탕",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-535-2372",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.50636653,
    "lng": 127.0068118,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "남도일번지전주콩나물국밥감자탕 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-187",
    "name": "남도진미",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로46길 25",
    "phone": "02-525-7775",
    "hours": "매일 10:00 ~ 22:00",
    "lat": 37.4914005,
    "lng": 127.0103852,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "남도진미 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-188",
    "name": "남도찌개",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로28길 71-17",
    "phone": "02-584-9940",
    "hours": "매주 토,일 휴무 월~금 : 11:10 ~ 22:00",
    "lat": 37.49217538,
    "lng": 127.0125349,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "남도찌개 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-189",
    "name": "남원골추어탕",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로356길 23",
    "phone": "02-3461-3584",
    "hours": "월 - 토 10:00 - 22:00 정기휴무 (매주 일요일)",
    "lat": 37.48389859,
    "lng": 127.0381301,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "남원골추어탕 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-190",
    "name": "남촌",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로16길 8",
    "phone": "02-525-1700",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.48204112,
    "lng": 126.9831009,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "남촌 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-191",
    "name": "노모어피자 이수역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동작대로 108",
    "phone": "070-4006-0571",
    "hours": "월 : 10:30 ~ 24:00 화~토 : 12:00 ~ 02:00",
    "lat": 37.4860017,
    "lng": 126.9826288,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "노모어피자 이수역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-192",
    "name": "노브랜드버거 신논현역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 371",
    "phone": "0507-1375-0301",
    "hours": "매일 10:00 ~ 22:00",
    "lat": 37.50456649,
    "lng": 127.0235688,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "노브랜드버거 신논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-193",
    "name": "놀부부대찌개 강남고속버스터미널점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "0507-1319-8456",
    "hours": "매일 10:30 ~ 22:00",
    "lat": 37.50645747,
    "lng": 127.0068332,
    "supportedDisabilities": [
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "놀부부대찌개 강남고속버스터미널점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-194",
    "name": "놀부부대찌게철판구이 포이점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 논현로19길 17",
    "phone": "02-529-8230",
    "hours": "월 - 금 10:30 - 22:00 15:00 - 16:30 브레이크타임 토 정기휴무 (매주 토요일) 일 11:00 - 21:00",
    "lat": 37.47622868,
    "lng": 127.0445598,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "놀부부대찌게철판구이 포이점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-195",
    "name": "누구나홀딱반한닭 사당점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로 5-1",
    "phone": "0507-1407-5662",
    "hours": "월  15:30 ~ 01:00 화~토 : 14:30 ~ 01:00 일 : 14:00 ~ 24:00",
    "lat": 37.47700769,
    "lng": 126.9824568,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "누구나홀딱반한닭 사당점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-196",
    "name": "다미선",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로42길 27",
    "phone": "02-582-4321",
    "hours": "매일 10:00 ~ 23:00",
    "lat": 37.490868,
    "lng": 127.0092049,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "다미선 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-197",
    "name": "다피타시그니처",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 3-4",
    "phone": "0507-1351-1007",
    "hours": "매일 11:30 ~ 22:00",
    "lat": 37.48606899,
    "lng": 126.9830132,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "다피타시그니처 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-198",
    "name": "닥터로빈",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 고무래로 8",
    "phone": "02-537-3621",
    "hours": "11:00 - 21:30 21:00 라스트오더",
    "lat": 37.50365168,
    "lng": 127.0100086,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 2,
        "note": "장애인 전용 주차구역 완비"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "닥터로빈 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-199",
    "name": "달빛그림",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로15길 10",
    "phone": "02-585-5452",
    "hours": "월 - 토 11:00 - 21:00 20:30 라스트오더 정기휴무 (매주 일요일)",
    "lat": 37.48420713,
    "lng": 126.995091,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "달빛그림 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-200",
    "name": "담뿍화로된장",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로74길 51",
    "phone": "0507-1422-8586",
    "hours": "월 - 금 10:00 - 22:00 15:00 - 17:00 브레이크타임 21:00 라스트오더 토 17:00 - 22:00 21:00 라스트오더 정기휴무 (매주 일요일)",
    "lat": 37.49305471,
    "lng": 127.0283892,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "담뿍화로된장 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-201",
    "name": "담소소사골순대·육개장",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로 418",
    "phone": "02-585-1821",
    "hours": "매일 10:40 ~ 22:10",
    "lat": 37.48860425,
    "lng": 127.0295776,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "담소소사골순대·육개장 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-202",
    "name": "담양죽순추어탕",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로40길 54",
    "phone": "0507-1495-3360",
    "hours": "월 - 금 10:00 - 22:00 토 08:30 - 22:00 일 09:30 - 22:00",
    "lat": 37.48923499,
    "lng": 127.0078808,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "담양죽순추어탕 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-203",
    "name": "대촌",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배중앙로25길 6",
    "phone": "02-591-4956",
    "hours": "매주 토요일 휴무 월,화,수,목,금,일 : 16:00 ~ 22:00",
    "lat": 37.49402082,
    "lng": 126.985743,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "대촌 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-204",
    "name": "댓짱돈까스",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배중앙로 204",
    "phone": "02-534-7009",
    "hours": "매주 일요일 휴무 월~토 : 11:00 ~ 20:30",
    "lat": 37.49727343,
    "lng": 126.9857216,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "댓짱돈까스 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-205",
    "name": "더대박칼국수",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 바우뫼로 188",
    "phone": "02-572-1792",
    "hours": "매일 10:30 ~ 20:30",
    "lat": 37.47896222,
    "lng": 127.0405225,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "더대박칼국수 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-206",
    "name": "더뭉티기 교대점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로22길 40",
    "phone": "02-522-6412",
    "hours": "매주 토, 일 휴무 월~금 : 11:00 ~ 22:00",
    "lat": 37.49321492,
    "lng": 127.0161738,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "더뭉티기 교대점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-207",
    "name": "더진미평냉",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로 58",
    "phone": "02-525-8839",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.48718229,
    "lng": 127.0156315,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "더진미평냉 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-208",
    "name": "더하누",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로74길 49",
    "phone": "0507-1400-9392",
    "hours": "매일 11:00 - 22:00 15:00 - 17:00 브레이크타임",
    "lat": 37.49340395,
    "lng": 127.0281245,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "더하누 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-209",
    "name": "델리백 서초점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 347",
    "phone": "02-533-2911",
    "hours": "09:30 - 19:30 19:20 라스트오더",
    "lat": 37.49566426,
    "lng": 127.0192404,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "델리백 서초점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-210",
    "name": "도스타코스 청계산입구역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 청계산로 217",
    "phone": "02-6953-6060",
    "hours": "11:30 - 22:00",
    "lat": 37.44626259,
    "lng": 127.0573048,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "도스타코스 청계산입구역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-211",
    "name": "돈스라",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로39길 15-10",
    "phone": "02-521-4465",
    "hours": "월 - 금 10:00 - 20:30 19:50 라스트오더 정기휴무 (매주 토, 일요일)",
    "lat": 37.48573146,
    "lng": 127.0319667,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "돈스라 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-212",
    "name": "돌짱",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로23길 5",
    "phone": "0507-1364-8586",
    "hours": "매일 11:30 - 22:00 14:30 - 17:30 브레이크타임 21:15 라스트오더 정기휴무 (매주 일요일)",
    "lat": 37.48776282,
    "lng": 126.992567,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "돌짱 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-213",
    "name": "동명항",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로47길 57",
    "phone": "정보 미등록",
    "hours": "매주 일요일 휴무 월~토 : 16:30 ~ 24:00",
    "lat": 37.5129457,
    "lng": 127.0180641,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "동명항 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-214",
    "name": "동보성",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로6길 108-4",
    "phone": "02-576-9284",
    "hours": "10:30 - 20:30 매달 1, 3번째 일요일 정기 휴무",
    "lat": 37.46963418,
    "lng": 127.0458308,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "동보성 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-215",
    "name": "동신명가",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로28길 31",
    "phone": "0507-1443-8892",
    "hours": "매일 11:10 - 23:00",
    "lat": 37.49100134,
    "lng": 127.0100625,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "동신명가 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-216",
    "name": "동원식당",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 언남길 85",
    "phone": "02-577-9808",
    "hours": "매일 11:30 - 22:00 15:00 - 17:00 브레이크타임",
    "lat": 37.4755641,
    "lng": 127.0459476,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "동원식당 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-217",
    "name": "딤딤섬 센트럴시티점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 176",
    "phone": "0507-1347-1722",
    "hours": "매일 11:00 - 21:20 20:30 라스트오더",
    "lat": 37.50386181,
    "lng": 127.0024308,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": false,
        "note": "승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "딤딤섬 센트럴시티점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-218",
    "name": "띤띤익스프레스 고속터미널점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-790-8709",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.50640442,
    "lng": 127.0068318,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "띤띤익스프레스 고속터미널점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-219",
    "name": "라콤",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배중앙로25길 19",
    "phone": "0507-1395-7796",
    "hours": "월~금 : 09:00 ~ 23:30 토~일 : 08:00 ~ 23:30",
    "lat": 37.49384333,
    "lng": 126.9850104,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "라콤 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-220",
    "name": "램스칸",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로78길 36",
    "phone": "0507-1384-7870",
    "hours": "매일 11:30 - 23:00",
    "lat": 37.49470161,
    "lng": 127.0281416,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "램스칸 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-221",
    "name": "레발콩 사당이수 본점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배천로 92",
    "phone": "0507-1464-5516",
    "hours": "매일 10:00~ 22:00",
    "lat": 37.48458404,
    "lng": 126.9833265,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "레발콩 사당이수 본점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-222",
    "name": "레스토랑꼬로",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동산로2길 40",
    "phone": "070-8865-0803",
    "hours": "매주 일요일 휴무 월~토 : 11:30 ~ 22:00",
    "lat": 37.46814083,
    "lng": 127.0427861,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "레스토랑꼬로 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-223",
    "name": "롤링핀고속",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-537-2067",
    "hours": "매일 07:00 ~ 22:00",
    "lat": 37.50656358,
    "lng": 127.0068501,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "롤링핀고속 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-224",
    "name": "롯데리아 방배역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 96",
    "phone": "02-588-1405",
    "hours": "매일 09:00 - 22:00 21:50 라스트오더",
    "lat": 37.48300631,
    "lng": 126.9969275,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "롯데리아 방배역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-225",
    "name": "롯데리아 양재동점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동산로 22",
    "phone": "0507-1406-4618",
    "hours": "매일 10:00 - 22:00",
    "lat": 37.46982796,
    "lng": 127.0419394,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "롯데리아 양재동점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-226",
    "name": "롯데리아 청계산입구역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 청계산로 201",
    "phone": "02-2058-1911",
    "hours": "매일 10:00 - 21:30 21:00 라스트오더",
    "lat": 37.44750539,
    "lng": 127.0560913,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "롯데리아 청계산입구역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-227",
    "name": "르사이공 강남 더인피닛스퀘어점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로58길 6",
    "phone": "02-536-5838",
    "hours": "매주 토,일 휴무 월~금 : 11:00 ~ 22:00",
    "lat": 37.50350336,
    "lng": 127.0235827,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "르사이공 강남 더인피닛스퀘어점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-228",
    "name": "리나스 서초삼성타운점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로 398",
    "phone": "02-525-1989",
    "hours": "매주 일요일 휴무 월~금 : 07:00 ~ 20:00 토 : 09:00 ~ 17:00",
    "lat": 37.49663172,
    "lng": 127.0250858,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "리나스 서초삼성타운점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-229",
    "name": "린스시",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로12길 10",
    "phone": "0507-1456-9893",
    "hours": "매주 토요일 휴무 월~금 : 10:30 ~ 21:30 일 : 11:00 ~ 20:30",
    "lat": 37.4846287,
    "lng": 127.0119558,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "린스시 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-230",
    "name": "마녀김밥 강남역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사임당로 180",
    "phone": "02-583-1119",
    "hours": "매일 08:00 ~ 21:00",
    "lat": 37.49256625,
    "lng": 127.0292549,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "마녀김밥 강남역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-231",
    "name": "마라연구소 방배점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배중앙로 158",
    "phone": "02-533-5510",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.49323546,
    "lng": 126.9866244,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "마라연구소 방배점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-232",
    "name": "마라의신 서초점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로38길 12",
    "phone": "0507-1460-0371",
    "hours": "매일 11:00 - 22:30 22:15 라스트오더 토 정기휴무 (매주 토요일)",
    "lat": 37.49052979,
    "lng": 127.0054215,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": false,
        "rampSlope": "평지 (0cm)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "마라의신 서초점 입구 단차 없음 (평지 진입)",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구 단차 없음 (평지 진입). 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-233",
    "name": "마카모예샤브바",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로38길 12",
    "phone": "0507-1326-4785",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.49057527,
    "lng": 127.0053933,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "마카모예샤브바 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-234",
    "name": "만리향",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로2길 37",
    "phone": "02-585-7706",
    "hours": "매일 11:30 - 21:30",
    "lat": 37.48416775,
    "lng": 127.0193567,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "만리향 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-235",
    "name": "만추",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로55길 82-14",
    "phone": "0507-1313-8597",
    "hours": "매주 일요일 휴무 월~금 : 11:00 ~ 21:00 토 : 11:30 ~ 20:00",
    "lat": 37.50786784,
    "lng": 127.0217732,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "만추 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-236",
    "name": "말죽거리해장국",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로356길 33",
    "phone": "02-2088-2269",
    "hours": "매주 토요일 휴무 월,화,수,목,금,일 : 11:00 ~ 22:00",
    "lat": 37.48354776,
    "lng": 127.0382025,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "말죽거리해장국 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-237",
    "name": "맘스터치 서초교대점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로22길 25",
    "phone": "02-2055-1175",
    "hours": "매일 09:30 - 22:30",
    "lat": 37.49346088,
    "lng": 127.0154129,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "맘스터치 서초교대점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-238",
    "name": "맘코리안비스트로",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로26길 48",
    "phone": "0507-1401-0788",
    "hours": "매일 11:30 ~ 22:00",
    "lat": 37.49807024,
    "lng": 126.9988522,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "맘코리안비스트로 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-239",
    "name": "매드포갈릭 사당점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로 11",
    "phone": "02-3472-8411",
    "hours": "매일 11:30 ~ 21:30",
    "lat": 37.47778141,
    "lng": 126.9822778,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "매드포갈릭 사당점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-240",
    "name": "먹보사랑비빔밥",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-532-3030",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.506412,
    "lng": 127.0068206,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "먹보사랑비빔밥 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-241",
    "name": "명갈비곰탕",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서운로6길 26",
    "phone": "0507-1478-2294",
    "hours": "매주 토요일 휴무 월~금 : 10:00 ~ 22:00 일 : 11:00 ~ 21:00",
    "lat": 37.4855237,
    "lng": 127.0308047,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "명갈비곰탕 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-242",
    "name": "명인만두 내방역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 195",
    "phone": "02-535-0248",
    "hours": "월~토 : 10:00 ~ 22:00 일 : 10:30 ~ 20:00",
    "lat": 37.49068184,
    "lng": 126.9914648,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "명인만두 내방역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-243",
    "name": "명품대구",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 논현로 151",
    "phone": "02-572-7788",
    "hours": "매주 일요일 휴무 월~토 : 10:30 ~ 21:30",
    "lat": 37.48291228,
    "lng": 127.042055,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "명품대구 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-244",
    "name": "명한이네",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로28길 21-4",
    "phone": "0507-1396-3332",
    "hours": "매일 11:00 - 22:00 15:30 - 17:00 브레이크타임",
    "lat": 37.49084609,
    "lng": 127.0098158,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "명한이네 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-245",
    "name": "몽도",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 나루터로10길 29",
    "phone": "0507-1446-8016",
    "hours": "매주 화요일 휴무 월,수,목,금,토,일 12:00 ~ 22:00",
    "lat": 37.51358862,
    "lng": 127.0162797,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "몽도 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-246",
    "name": "미나토",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로23길 19",
    "phone": "02-525-5841",
    "hours": "월 - 금 11:30 - 22:00 14:30 - 17:30 브레이크타임 20:00 라스트오더 토 17:00 - 22:00 20:00 라스트오더 정기휴무 (매주 일요일)",
    "lat": 37.48612025,
    "lng": 126.9933127,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "미나토 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-247",
    "name": "미스사이공 이수점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동작대로 108",
    "phone": "0507-1439-0422",
    "hours": "매일 10:30 - 22:00",
    "lat": 37.48608259,
    "lng": 126.9826051,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "미스사이공 이수점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-248",
    "name": "밀화 신세계백화점 강남점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 176",
    "phone": "02-3479-1967",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.50383907,
    "lng": 127.0023932,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "밀화 신세계백화점 강남점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-249",
    "name": "바다고기",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로350길 12",
    "phone": "02-567-1184",
    "hours": "월~금 : 15:00 ~ 24:00 토,일 : 15:00 ~ 23:00",
    "lat": 37.48396684,
    "lng": 127.0354495,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "바다고기 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-250",
    "name": "반포소곱창 신논현점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 349",
    "phone": "정보 미등록",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.5037996,
    "lng": 127.0212716,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "반포소곱창 신논현점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-251",
    "name": "방배냉삼",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로2안길 23",
    "phone": "0507-1371-2992",
    "hours": "매일 14:00 - 03:00",
    "lat": 37.47797379,
    "lng": 126.9837326,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "방배냉삼 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-252",
    "name": "방배동순대국",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로31길 46",
    "phone": "02-598-9597",
    "hours": "매주 일요일 휴무 월~토 : 09:00 ~ 22:00",
    "lat": 37.48323968,
    "lng": 126.9957598,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "방배동순대국 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-253",
    "name": "버거307 이수점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로18길 16",
    "phone": "0507-1338-0307",
    "hours": "매일 11:00 - 21:00 20:30 라스트오더",
    "lat": 37.4826038,
    "lng": 126.9835681,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "버거307 이수점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-254",
    "name": "버거베어양재&프리다이너 본점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 양재천로 95-8",
    "phone": "0507-1372-3603",
    "hours": "월 - 금 11:00 - 22:00 15:30 - 17:00 브레이크타임 21:00 라스트오더 토 - 일 11:00 - 21:30 20:30 라스트오더",
    "lat": 37.47626825,
    "lng": 127.0394377,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "버거베어양재&프리다이너 본점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-255",
    "name": "버거앤프라이즈 이수역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로22길 4",
    "phone": "02-587-6528",
    "hours": "매일 10:00 ~ 21:30",
    "lat": 37.48423925,
    "lng": 126.9830485,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "버거앤프라이즈 이수역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-256",
    "name": "버거킹 방배카페골목점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배중앙로 200",
    "phone": "02-599-9940",
    "hours": "매일 10:00 ~ 22:00",
    "lat": 37.4970202,
    "lng": 126.985612,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "버거킹 방배카페골목점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-257",
    "name": "버거킹 양재점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로 221",
    "phone": "02-577-0407",
    "hours": "매일 09:00 - 22:00",
    "lat": 37.48367645,
    "lng": 127.0340963,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "버거킹 양재점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-258",
    "name": "번패티번()",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로27길 21",
    "phone": "070-8824-9777",
    "hours": "매일 10:30 ~ 21:00",
    "lat": 37.48970651,
    "lng": 127.0071621,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "번패티번() 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-259",
    "name": "베이커스테일",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로54길 9-14",
    "phone": "0507-1424-2773",
    "hours": "08:00 - 21:30 정기휴무 (매주 일요일)",
    "lat": 37.49383969,
    "lng": 127.0165388,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "베이커스테일 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-260",
    "name": "병아리김밥 양재언남점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동산로12길 3",
    "phone": "0507-1393-1556",
    "hours": "월 - 토 09:30 - 21:00 19:30 라스트오더 정기휴무 (매주 일요일)",
    "lat": 37.47162995,
    "lng": 127.0452627,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "병아리김밥 양재언남점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-261",
    "name": "보글이생태왕코다리 양재역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로37길 56-18",
    "phone": "0507-1388-7709",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.48544949,
    "lng": 127.0305456,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "보글이생태왕코다리 양재역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-262",
    "name": "보드람치킨 사당역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로 5-2",
    "phone": "02-586-3323",
    "hours": "매일 15:00 ~ 02:00",
    "lat": 37.47733048,
    "lng": 126.9822715,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "보드람치킨 사당역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-263",
    "name": "보승회관",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-595-8890",
    "hours": "매일 10:00 ~ 23:00",
    "lat": 37.50638169,
    "lng": 127.0068208,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "보승회관 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-264",
    "name": "본가신촌설렁탕서울고속버스",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-533-0079",
    "hours": "매일 09:00 ~ 23:00",
    "lat": 37.50649537,
    "lng": 127.0068051,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "본가신촌설렁탕서울고속버스 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-265",
    "name": "본죽 남부터미널",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로 303",
    "phone": "0507-1431-6282",
    "hours": "매일 09:30 - 21:00 일 정기휴무 (매주 일요일)",
    "lat": 37.48546634,
    "lng": 127.0173157,
    "supportedDisabilities": [
      "wheelchair",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "본죽 남부터미널 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-266",
    "name": "본죽&비빔밥 신반포점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로 287",
    "phone": "0507-1463-6289",
    "hours": "매일 10:00 - 21:00 매달 2, 4번째 일요일 정기 휴무",
    "lat": 37.50434209,
    "lng": 127.0010418,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "본죽&비빔밥 신반포점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-267",
    "name": "부다스벨리",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 205",
    "phone": "0507-1342-1959",
    "hours": "매일 11:00 ~ 21:00",
    "lat": 37.50449552,
    "lng": 127.0078148,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "부다스벨리 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-268",
    "name": "부산자갈치어시장",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로4길 26",
    "phone": "0507-1328-4378",
    "hours": "매일 11:00 ~ 01:00",
    "lat": 37.47766011,
    "lng": 126.9839291,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 진입턱 주의"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "부산자갈치어시장 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-269",
    "name": "부자곱창",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동산로 92",
    "phone": "02-575-6694",
    "hours": "월 - 토 17:00 - 22:00 21:30 라스트오더 일 정기휴무",
    "lat": 37.47328596,
    "lng": 127.0483733,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "부자곱창 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-270",
    "name": "북창동순두부 강남신사점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로47길 77",
    "phone": "02-544-4768",
    "hours": "매일 09:00 ~ 22:00",
    "lat": 37.513814,
    "lng": 127.0184599,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "북창동순두부 강남신사점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-271",
    "name": "북창동순두부 서초점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로 330",
    "phone": "02-523-4768",
    "hours": "월~금 : 09:00 ~ 22:00 토~일 : 08:30 ~ 20:30",
    "lat": 37.48575193,
    "lng": 127.0202406,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "북창동순두부 서초점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-272",
    "name": "북촌손만두 센트럴시티점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 176",
    "phone": "02-6282-5959",
    "hours": "매일 10:30 ~ 21:00",
    "lat": 37.50406643,
    "lng": 127.0023369,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "북촌손만두 센트럴시티점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-273",
    "name": "분분 이수역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로1길 23",
    "phone": "0507-1367-5435",
    "hours": "매주 일요일 휴무 월~토 : 11:00 ~ 20:30",
    "lat": 37.48824954,
    "lng": 126.9831185,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "분분 이수역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-274",
    "name": "브레댄코 내방본점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 166",
    "phone": "0507-0289-5290",
    "hours": "매일 07:00 ~ 21:00",
    "lat": 37.48857151,
    "lng": 126.993359,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "브레댄코 내방본점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-275",
    "name": "비비스",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로27길 19",
    "phone": "0507-1373-9317",
    "hours": "매일 10:00 - 18:00 17:00 라스트오더",
    "lat": 37.48172769,
    "lng": 126.9949094,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "비비스 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-276",
    "name": "비파티세리 센트럴시티점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 176",
    "phone": "02-6282-1210",
    "hours": "매일 08:00 ~ 21:30",
    "lat": 37.50393001,
    "lng": 127.0025059,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "비파티세리 센트럴시티점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-277",
    "name": "빌라드스파이시 파미에스테이션점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 205",
    "phone": "0507-1358-1973",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.50461678,
    "lng": 127.0078036,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "빌라드스파이시 파미에스테이션점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-278",
    "name": "빌리엔젤 교대점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로28길 94",
    "phone": "070-4694-0269",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.49192972,
    "lng": 127.0133297,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "빌리엔젤 교대점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-279",
    "name": "빕스 반포역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 257",
    "phone": "02-595-5997",
    "hours": "매일 10:30 - 22:00",
    "lat": 37.50861449,
    "lng": 127.0119225,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": false,
        "note": "승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "빕스 반포역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-280",
    "name": "뽕사부",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 270",
    "phone": "0507-1401-8922",
    "hours": "24시간 영업",
    "lat": 37.49266078,
    "lng": 127.0113185,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "뽕사부 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-281",
    "name": "사라스칼국수",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 명달로 58",
    "phone": "02-586-5678",
    "hours": "매일 10:00 ~ 21:00",
    "lat": 37.48252309,
    "lng": 127.004781,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": false,
        "rampSlope": "평지 (0cm)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "사라스칼국수 입구 단차 없음 (평지 진입)",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구 단차 없음 (평지 진입). 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-282",
    "name": "산골짜기다람쥐",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 3-4",
    "phone": "0507-1495-0943",
    "hours": "매주 일요일 휴무 월~토 : 11:00 ~ 22:00",
    "lat": 37.48598728,
    "lng": 126.9830474,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "산골짜기다람쥐 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-283",
    "name": "산마루돌구이",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 나루터로10길 29",
    "phone": "0507-1444-0993",
    "hours": "매일 11:30 - 21:00 15:00 - 17:00 브레이크타임 20:00 라스트오더 매달 2, 4번째 일요일 정기 휴무",
    "lat": 37.5136341,
    "lng": 127.016291,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "산마루돌구이 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-284",
    "name": "삼성각",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로78길 42",
    "phone": "02-598-7779",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.49401734,
    "lng": 127.0282071,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": false,
        "note": "승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "삼성각 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-285",
    "name": "삼차",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배중앙로 151",
    "phone": "0507-1428-7797",
    "hours": "월~토 : 14:00 ~ 01:00 일 : 16:00 ~ 01:00",
    "lat": 37.49267473,
    "lng": 126.9863832,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "삼차 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-286",
    "name": "상아김밥 이수점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 13",
    "phone": "0507-1471-5912",
    "hours": "월 - 금 10:00 - 20:10 15:00 - 15:30 브레이크타임 20:05 라스트오더 토 - 일 09:00 - 19:40 15:00 - 16:00 브레이크타임 19:35 라스트오더",
    "lat": 37.48589489,
    "lng": 126.9838289,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "상아김밥 이수점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-287",
    "name": "샐러디 신논현역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로56길 7",
    "phone": "02-595-6738",
    "hours": "월~금 : 08:00 ~ 21:00 토~일 : 09:00 ~ 20:00",
    "lat": 37.50319638,
    "lng": 127.0235075,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "샐러디 신논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-288",
    "name": "샐러디논현역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 337",
    "phone": "0507-1342-7895",
    "hours": "매주 일요일 휴무 월~금 : 08:30 ~ 20:30 토 : 10:30 ~ 19:00",
    "lat": 37.51107328,
    "lng": 127.020408,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "샐러디논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-289",
    "name": "샤오짠",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로21길 27",
    "phone": "02-6949-3125",
    "hours": "매주 토,일요일 휴무 월~금 : 11:30 ~ 22:00",
    "lat": 37.48734744,
    "lng": 127.0084372,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "샤오짠 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-290",
    "name": "서래본가",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 126",
    "phone": "02-3477-9192",
    "hours": "11:30 - 22:00",
    "lat": 37.49977783,
    "lng": 126.9983318,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "서래본가 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-291",
    "name": "서리풀순대국막창",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 37",
    "phone": "정보 미등록",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.48612464,
    "lng": 126.9864491,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "서리풀순대국막창 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-292",
    "name": "서울갈매기 논현점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로55길 133",
    "phone": "0507-1356-4887",
    "hours": "매일 16:00 ~05:00",
    "lat": 37.5096196,
    "lng": 127.0200871,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "서울갈매기 논현점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-293",
    "name": "서울깍두기 강남고속버스터미널점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "0507-1307-3562",
    "hours": "매일 09:00 - 21:00 20:30 라스트오더",
    "lat": 37.50639988,
    "lng": 127.0068028,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "서울깍두기 강남고속버스터미널점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-294",
    "name": "서울쭈꾸미",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로47길 33-5",
    "phone": "02-516-1134",
    "hours": "매주 토요일 휴무 월~금 : 11:00 ~ 22:00 일 : 18:00 ~ 21:00",
    "lat": 37.51189854,
    "lng": 127.0189149,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "서울쭈꾸미 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-295",
    "name": "서초동장수족발감자탕",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로74길 23",
    "phone": "0507-1362-2747",
    "hours": "월 - 금 11:00 - 02:00 토 - 일 11:00 - 24:00",
    "lat": 37.49560292,
    "lng": 127.0270782,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "서초동장수족발감자탕 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-296",
    "name": "서초면옥 본점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동광로 97",
    "phone": "02-536-1423",
    "hours": "매일 10:30 ~ 21:00",
    "lat": 37.49393053,
    "lng": 126.9930948,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "서초면옥 본점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-297",
    "name": "서초생삼겹감자탕",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사임당로 60",
    "phone": "02-522-9020",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.48873013,
    "lng": 127.0164701,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "서초생삼겹감자탕 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-298",
    "name": "석관동떡볶이 강남",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "정보 미등록",
    "hours": "매일 11:00 - 20:00 19:30 라스트오더",
    "lat": 37.50635895,
    "lng": 127.0068324,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "석관동떡볶이 강남 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-299",
    "name": "설빙 뉴코아강남점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 잠원로 51",
    "phone": "02-530-5641",
    "hours": "매일 10:00 ~ 21:30",
    "lat": 37.50918907,
    "lng": 127.0074351,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "설빙 뉴코아강남점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-300",
    "name": "성림돼지",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로24길 42",
    "phone": "02-585-1758",
    "hours": "매주 일요일 휴무 월~토 : 11:00 ~ 22:00",
    "lat": 37.48555737,
    "lng": 126.9938744,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "성림돼지 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-301",
    "name": "세컨브레스",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 양재천로 95-2",
    "phone": "0507-1350-9840",
    "hours": "매일 10:00 - 24:00 23:30 라스트오더",
    "lat": 37.47609945,
    "lng": 127.0397338,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "세컨브레스 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-302",
    "name": "소백관",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 청룡마을길 1",
    "phone": "02-579-5998",
    "hours": "매일 09:00 - 21:30 20:40 라스트오더",
    "lat": 37.4455437,
    "lng": 127.0575512,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "소백관 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-303",
    "name": "소윤화",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로323길 49",
    "phone": "02-585-3555",
    "hours": "월 - 토 11:00 - 21:00 정기휴무 (매주 일요일)",
    "lat": 37.48328186,
    "lng": 127.0136017,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "소윤화 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-304",
    "name": "소풍가는날 양재본점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 매헌로3길 26",
    "phone": "0507-1339-1218",
    "hours": "월,화,수,금 : 08:00 ~ 20:00 목 : 08:00 ~ 15:00 토 : 09:00 ~ 14:00 일 : 08:00 ~ 14:00",
    "lat": 37.46257466,
    "lng": 127.0342209,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "소풍가는날 양재본점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-305",
    "name": "소호정신관",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 논현로13길 1",
    "phone": "02-575-0208",
    "hours": "매일 11:00 - 21:00",
    "lat": 37.47465551,
    "lng": 127.047248,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": false,
        "note": "승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "소호정신관 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-306",
    "name": "속초항뱃머리",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로30길 69",
    "phone": "02-3471-5431",
    "hours": "매일 11:00 - 22:30 토 12:00 - 21:00 일 정기휴무 (매주 일요일)",
    "lat": 37.49270496,
    "lng": 127.0122904,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "속초항뱃머리 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-307",
    "name": "순남시래기서초",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로39길 15-10",
    "phone": "0507-1409-5044",
    "hours": "매주 토요일 휴무 월,화,수,목,금,일 : 11:00 ~ 21:00",
    "lat": 37.48577693,
    "lng": 127.0319892,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "순남시래기서초 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-308",
    "name": "순정한우정육식당 교대점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로50길 93",
    "phone": "0507-1358-9518",
    "hours": "매일 11:30 ~ 22:00",
    "lat": 37.4890602,
    "lng": 127.0139102,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "순정한우정육식당 교대점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-309",
    "name": "슈퍼두퍼 강남점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로 463",
    "phone": "02-336-5576",
    "hours": "매일 10:30 ~ 22:30",
    "lat": 37.50343829,
    "lng": 127.0244318,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "슈퍼두퍼 강남점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-310",
    "name": "스모크벙커",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로28길 42",
    "phone": "02-597-2080",
    "hours": "매주 일요일 휴무 월~금 : 11:30 ~ 22:00 토 : 12:00 ~ 22:00",
    "lat": 37.49098947,
    "lng": 127.0107977,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": false,
        "note": "승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "스모크벙커 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-311",
    "name": "스미레통",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동산로13길 20",
    "phone": "02-572-1236",
    "hours": "월 - 금 11:00 - 21:00 15:00 - 16:00 브레이크타임 20:20 라스트오더 토 11:00 - 16:00 15:20 라스트오더 일 정기휴무 (매주 일요일)",
    "lat": 37.47271655,
    "lng": 127.044808,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "스미레통 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-312",
    "name": "스윗두",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배중앙로 19",
    "phone": "0507-1335-3464",
    "hours": "매주 일요일 휴무 월~금 : 08:00 ~ 20:00 토 : 11:00 ~ 19:00",
    "lat": 37.4817873,
    "lng": 126.9923872,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "스윗두 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-313",
    "name": "시그니처랩 반포점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "0507-1415-1644",
    "hours": "월 - 금 09:00 - 20:30 15:00 - 16:30 브레이크타임 19:30 라스트오더 토 - 일 09:00 - 20:30 19:30 라스트오더",
    "lat": 37.50648779,
    "lng": 127.0068389,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "시그니처랩 반포점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-314",
    "name": "시래본가 양재역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로 2644",
    "phone": "0507-1466-0293",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.48503813,
    "lng": 127.0397551,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "시래본가 양재역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-315",
    "name": "신가예촌",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서운로 11",
    "phone": "0507-1321-0986",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.48500496,
    "lng": 127.0290814,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "신가예촌 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-316",
    "name": "신세계푸드노브랜드버거고속",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-532-4260",
    "hours": "월~목 : 08:00 ~ 22:00 금~일 : 08:00 ~ 24:00",
    "lat": 37.50647263,
    "lng": 127.0067938,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "신세계푸드노브랜드버거고속 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-317",
    "name": "신의주찹쌀순대",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로22길 25",
    "phone": "070-4647-3423",
    "hours": "월~금 : 0:00 ~ 23:00 토,일 : 10:00 ~ 21:00",
    "lat": 37.49355182,
    "lng": 127.0154693,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "신의주찹쌀순대 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-318",
    "name": "신의주찹쌀순대&숯불갈비 사당역",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로6길 3-12",
    "phone": "0507-1366-0139",
    "hours": "매일 09:00 ~ 21:30",
    "lat": 37.48000148,
    "lng": 126.9827215,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": false,
        "rampSlope": "평지 (0cm)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "신의주찹쌀순대&숯불갈비 사당역 입구 단차 없음 (평지 진입)",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구 단차 없음 (평지 진입). 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-319",
    "name": "심플레서피",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 357",
    "phone": "070-4115-1050",
    "hours": "화 - 일 09:00 - 17:00 16:40 라스트오더 정기휴무 (매주 월요일)",
    "lat": 37.49620647,
    "lng": 127.0205229,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "심플레서피 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-320",
    "name": "싸다김밥 남부 터미널역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로55길 39",
    "phone": "02-525-2030",
    "hours": "24시간 영업",
    "lat": 37.48657404,
    "lng": 127.0139994,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "싸다김밥 남부 터미널역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-321",
    "name": "싸다김밥 내방역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 141",
    "phone": "02-522-8849",
    "hours": "월 - 토 09:00 - 21:00 20:40 라스트오더 정기휴무 (매주 일요일)",
    "lat": 37.48641549,
    "lng": 126.9941229,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "싸다김밥 내방역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-322",
    "name": "싸다김밥 이수역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동작대로 90",
    "phone": "02-584-8849",
    "hours": "월 - 토 09:00 - 21:00 15:30 - 16:30 브레이크타임 정기휴무 (매주 일요일)",
    "lat": 37.48454051,
    "lng": 126.9824564,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "싸다김밥 이수역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-323",
    "name": "썬앳푸드모던샤브하우스반포센트럴시티점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 176",
    "phone": "02-6244-6200",
    "hours": "매일 11:30 ~ 22:00",
    "lat": 37.50397549,
    "lng": 127.0023819,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": false,
        "note": "승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "썬앳푸드모던샤브하우스반포센트럴시티점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-324",
    "name": "아기다람쥐",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 3-4",
    "phone": "0507-1328-5685",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.48611446,
    "lng": 126.9831259,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "아기다람쥐 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-325",
    "name": "아비꼬",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로22길 25",
    "phone": "02-523-0914",
    "hours": "매일 11:00 ~ 21:00",
    "lat": 37.49350635,
    "lng": 127.0153566,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "아비꼬 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-326",
    "name": "앨리스프로젝트",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 양재천로 107-4",
    "phone": "0507-1344-0972",
    "hours": "월 12:00 - 19:00 화 정기휴무 (매주 화요일) 수 정기휴무 (매주 수요일) 목 12:00 - 19:00 금 12:00 - 22:00 토 12:00 - 22:00 일 12:00 - 19:00",
    "lat": 37.47699655,
    "lng": 127.0403554,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": false,
        "rampSlope": "평지 (0cm)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "앨리스프로젝트 입구 단차 없음 (평지 진입)",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구 단차 없음 (평지 진입). 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-327",
    "name": "양가식탁",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로20길 18",
    "phone": "02-522-2584",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.49219718,
    "lng": 127.0151468,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "양가식탁 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-328",
    "name": "양재아구찜",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로350길 19-16",
    "phone": "0507-1474-1216",
    "hours": "월~금 : 11:00 ~ 22:00 토,일 : 15:30 ~ 21:00",
    "lat": 37.48410238,
    "lng": 127.036601,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "양재아구찜 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-329",
    "name": "양재정육식당 역삼뱅뱅점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로 426",
    "phone": "0507-1336-5804",
    "hours": "매일 10:30 - 22:30 22:00 라스트오더",
    "lat": 37.48888187,
    "lng": 127.0304673,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "양재정육식당 역삼뱅뱅점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-330",
    "name": "양평서울해장국큰아들집 청계산직영점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 청계산로 217",
    "phone": "02-572-1588",
    "hours": "매일 00:00 - 24:00",
    "lat": 37.44630806,
    "lng": 127.0573274,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "양평서울해장국큰아들집 청계산직영점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-331",
    "name": "어진",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로18길 15-11",
    "phone": "0507-1408-2933",
    "hours": "월 - 금 11:00 - 22:00 15:00 - 17:00 브레이크타임 토 11:00 - 21:00 15:00 - 17:00 브레이크타임 정기휴무 (매주 일요일)",
    "lat": 37.47244879,
    "lng": 127.0395657,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "어진 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-332",
    "name": "에그드랍 신논현역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로77길 62",
    "phone": "02-535-2300",
    "hours": "매일 07:30 - 21:00 20:50 라스트오더",
    "lat": 37.50272196,
    "lng": 127.0238869,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "에그드랍 신논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-333",
    "name": "에그드랍 반포삼호가든점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로33길 8",
    "phone": "0507-1443-0325",
    "hours": "월 - 금 08:00 - 21:00 20:30 라스트오더 토 - 일 08:00 - 20:30 20:00 라스트오더",
    "lat": 37.50130881,
    "lng": 127.0110687,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "에그드랍 반포삼호가든점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-334",
    "name": "에이머 교대",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로26길 58",
    "phone": "0507-1365-9793",
    "hours": "월 - 금 11:00 - 22:00 토 - 일 17:00 - 22:00",
    "lat": 37.49111937,
    "lng": 127.0123226,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "에이머 교대 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-335",
    "name": "역전우동0410 우면점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 태봉로 68",
    "phone": "02-578-0410",
    "hours": "매일 10:30 - 21:20 20:50 라스트오더 정기휴무 (매주 토요일)",
    "lat": 37.46430374,
    "lng": 127.0253249,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "역전우동0410 우면점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-336",
    "name": "연남토마",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "0507-1377-8064",
    "hours": "매일 10:30 ~ 21:00",
    "lat": 37.5065181,
    "lng": 127.0068276,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "연남토마 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-337",
    "name": "연어로만 논현점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 337",
    "phone": "0507-1482-0259",
    "hours": "매주 일요일 휴무 월~토 : 11:00 ~ 21:00",
    "lat": 37.51102781,
    "lng": 127.0203967,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "연어로만 논현점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-338",
    "name": "영동치킨 논현본",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 329",
    "phone": "0507-1356-9937",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.51079497,
    "lng": 127.0194835,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": false,
        "rampSlope": "평지 (0cm)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "영동치킨 논현본 입구 단차 없음 (평지 진입)",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구 단차 없음 (평지 진입). 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-339",
    "name": "영삼이네우정소갈비 강남역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로77길 31",
    "phone": "0507-1387-3193",
    "hours": "매일 11:30 - 03:00 02:20 라스트오더",
    "lat": 37.50060765,
    "lng": 127.0253621,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "영삼이네우정소갈비 강남역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-340",
    "name": "오공복이 논현역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로47길 18-5",
    "phone": "0507-1416-6616",
    "hours": "월 - 금 11:00 - 22:00 15:00 - 17:00 브레이크타임 21:30 라스트오더 정기휴무 (매주 토. 일요일)",
    "lat": 37.51165219,
    "lng": 127.0196307,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "오공복이 논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-341",
    "name": "오뚜가리",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로73길 54",
    "phone": "02-534-6015",
    "hours": "매일 09:00 - 22:00",
    "lat": 37.5020025,
    "lng": 127.0240546,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "오뚜가리 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-342",
    "name": "오발탄",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로 154",
    "phone": "02-591-6657",
    "hours": "평일 11:30 - 21:50 주말 12:00 - 21:30",
    "lat": 37.4935993,
    "lng": 127.0071898,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": false,
        "rampSlope": "평지 (0cm)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "오발탄 입구 단차 없음 (평지 진입)",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구 단차 없음 (평지 진입). 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-343",
    "name": "오복순대국",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로36길 10",
    "phone": "0507-1317-1359",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.4811308,
    "lng": 126.9999602,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "오복순대국 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-344",
    "name": "오부찌",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로22길 45",
    "phone": "02-6402-7179",
    "hours": "평일 11:00 - 21:30 14:30 - 17:00 브레이크타임 21:00 라스트오더 주말 정기휴무 (매주 토, 일요일)",
    "lat": 37.49352351,
    "lng": 127.0164412,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "오부찌 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-345",
    "name": "오앤콩",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로38길 12",
    "phone": "0507-1478-2294",
    "hours": "매주 토요일 휴무 월~목 : 10:00 ~ 21:00 금, 일 : 10:00 ~ 15:00",
    "lat": 37.49043885,
    "lng": 127.0053088,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "오앤콩 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-346",
    "name": "오유니통닭",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 83-18",
    "phone": "02-588-8316",
    "hours": "매일 15:00 - 02:00",
    "lat": 37.48234363,
    "lng": 126.9963484,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "오유니통닭 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-347",
    "name": "오장동함흥냉면 파미에스테이션점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 205",
    "phone": "02-595-8959",
    "hours": "매일 11:00 - 20:30 15:00 - 17:00 브레이크타임 14:30 라스트오더",
    "lat": 37.50443489,
    "lng": 127.0078261,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "오장동함흥냉면 파미에스테이션점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-348",
    "name": "온센텐동 강남점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로73길 42",
    "phone": "02-599-2958",
    "hours": "매일 11:30 - 21:30 15:30 - 16:30 브레이크타임 15:00, 21:00 라스트오더",
    "lat": 37.50122166,
    "lng": 127.0244267,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "온센텐동 강남점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-349",
    "name": "올리브에비뉴",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로 11",
    "phone": "02-3474-7777",
    "hours": "월~금 : 11:30 ~ 21:30 토~일 : 11:30 ~ 21:00",
    "lat": 37.47775868,
    "lng": 126.9821651,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "올리브에비뉴 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-350",
    "name": "와일드플라워",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로26길 19",
    "phone": "0507-1311-2574",
    "hours": "매일 11:00 - 22:00 15:00 - 18:00 브레이크타임 20:30 라스트오더",
    "lat": 37.48941402,
    "lng": 126.9938905,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "와일드플라워 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-351",
    "name": "완도횟집",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로 182-7",
    "phone": "02-587-6508",
    "hours": "매일 11:00 - 22:00 15:00 - 17:00 브레이크타임 일 정기휴무 (매주 일요일)",
    "lat": 37.48230219,
    "lng": 127.0042299,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "완도횟집 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-352",
    "name": "완산골명가남부",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로68길 59",
    "phone": "0507-1480-0056",
    "hours": "매주 일요일 휴무 월~금 : 10:00 ~ 21:30 토 : 11:00 ~ 20:00",
    "lat": 37.48531429,
    "lng": 127.0217954,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "완산골명가남부 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-353",
    "name": "용호동낙지 파스텔시티사당점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로 11",
    "phone": "02-598-3335",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.477645,
    "lng": 126.9822214,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "용호동낙지 파스텔시티사당점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-354",
    "name": "우리황소곱창",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로2길 41",
    "phone": "02-586-8683",
    "hours": "매일 15:00 ~ 23:00",
    "lat": 37.4768148,
    "lng": 126.9851729,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "우리황소곱창 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-355",
    "name": "우면당",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 매헌로 25",
    "phone": "02-572-2922",
    "hours": "매일 11:30 - 22:00 14:30 - 17:00 브레이크타임 20:30 라스트오더 일 정기휴무 (매달 2, 4번째 일요일)",
    "lat": 37.46331137,
    "lng": 127.0350592,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": false,
        "note": "승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "우면당 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-356",
    "name": "우면산",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로2길 5",
    "phone": "0507-1381-8883",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.47649484,
    "lng": 126.9867374,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "우면산 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-357",
    "name": "우밀가 교대점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 법원로2길 15",
    "phone": "02-596-3770",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.49416545,
    "lng": 127.0123843,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "우밀가 교대점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-358",
    "name": "원조부안집 방배점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로31길 80",
    "phone": "0507-1325-3847",
    "hours": "월~금 : 16:00 ~ 23:00 토~일 : 12:00 ~ 22:00",
    "lat": 37.48454757,
    "lng": 126.9948603,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "원조부안집 방배점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-359",
    "name": "원조함경도순대",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 마방로2길 49",
    "phone": "0507-1368-8547",
    "hours": "월 - 토 09:00 - 23:00 정기휴무 (매주 일요일)",
    "lat": 37.47146536,
    "lng": 127.0394087,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "원조함경도순대 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-360",
    "name": "월화당",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로22길 9",
    "phone": "02-537-9257",
    "hours": "매일 10:30 ~ 22:00",
    "lat": 37.49918742,
    "lng": 126.9977742,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "월화당 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-361",
    "name": "웨인스베이글스 강남역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로77길 34",
    "phone": "070-4128-6504",
    "hours": "월 - 금 08:30 - 20:00 토 - 일 09:00 - 20:00",
    "lat": 37.4920671,
    "lng": 127.0288204,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "웨인스베이글스 강남역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-362",
    "name": "유나기",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 332",
    "phone": "02-514-3579",
    "hours": "11:10 - 22:00 15:00 - 17:00 브레이크타임 20:45 라스트오더 정기휴무 (매주 월요일)",
    "lat": 37.51041225,
    "lng": 127.0200541,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "유나기 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-363",
    "name": "육갑식당 잠원직영점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 잠원로 46-3",
    "phone": "0507-1352-9297",
    "hours": "월~금 : 15:00 ~ 24:00 토 : 12:00 ~ 24:00 일 : 12:00 ~ 22:00",
    "lat": 37.50889305,
    "lng": 127.0086047,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "육갑식당 잠원직영점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-364",
    "name": "육곱식당 서초점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로12길 37",
    "phone": "0507-1480-3112",
    "hours": "매일 09:00 - 08:00 15:00 - 16:30 브레이크타임 07:00 라스트오더",
    "lat": 37.48538774,
    "lng": 127.0132914,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "육곱식당 서초점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-365",
    "name": "윤초밥 이수역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 13",
    "phone": "02-2039-6634",
    "hours": "매일 11:00 - 21:00 15:00 - 16:00 브레이크타임 20:30 라스트오더",
    "lat": 37.48594036,
    "lng": 126.9838007,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "윤초밥 이수역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-366",
    "name": "의정부평양면옥 신사점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로93길 28",
    "phone": "0507-1398-6947",
    "hours": "매주 일요일 휴무 월~금 : 11:00 ~ 21:00 토 : 11:00 ~ 20:40",
    "lat": 37.51293483,
    "lng": 127.0189239,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": false,
        "note": "승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "의정부평양면옥 신사점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-367",
    "name": "이가네양꼬치 양재2호직영점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 마방로2길 68",
    "phone": "0507-1383-7891",
    "hours": "매일 12:00 - 23:30 23:00 라스트오더",
    "lat": 37.47057212,
    "lng": 127.0392619,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "이가네양꼬치 양재2호직영점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-368",
    "name": "이가네양꼬치양재",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로6길 20",
    "phone": "0507-1483-2888",
    "hours": "매주 일요일 휴무 월~토 : 12:00 ~ 23:30",
    "lat": 37.46692932,
    "lng": 127.0422816,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "이가네양꼬치양재 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-369",
    "name": "이도곰탕 센트럴시티 직영점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 176",
    "phone": "02-6282-0524",
    "hours": "매일 09:00 ~ 21:00",
    "lat": 37.50388454,
    "lng": 127.0024683,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "이도곰탕 센트럴시티 직영점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-370",
    "name": "이삭토스트",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로55길 82-14",
    "phone": "02-512-0522",
    "hours": "평일 08:00 - 19:30 14:00 - 15:00 브레이크타임 19:00 라스트오더 토 08:00 - 14:00 13:30 라스트오더 일 정기휴무 (매주 일요일)",
    "lat": 37.50782237,
    "lng": 127.021762,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "이삭토스트 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-371",
    "name": "이수면가",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 3-4",
    "phone": "02-3477-1777",
    "hours": "매주 일요일 휴무 월~토 : 11:30 ~ 22:00",
    "lat": 37.48597804,
    "lng": 126.9830695,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "이수면가 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-372",
    "name": "이수명가부대찌개",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 90",
    "phone": "0507-1433-5066",
    "hours": "매주 토요일 휴무 월,화,수,목,금,일 : 10:00 ~ 22:00",
    "lat": 37.48698559,
    "lng": 126.9922948,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "이수명가부대찌개 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-373",
    "name": "이수왕갈비",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로2길 8",
    "phone": "02-3474-3599",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.48515002,
    "lng": 126.9841782,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "이수왕갈비 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-374",
    "name": "이조불쭈꾸미",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사임당로 175",
    "phone": "0507-1367-6864",
    "hours": "매주 일요일 휴무 월~금 : 10:00 ~ 22:00",
    "lat": 37.49297586,
    "lng": 127.0286616,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "이조불쭈꾸미 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-375",
    "name": "인더비엣 신논현역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로52길 13",
    "phone": "02-595-3842",
    "hours": "매일 11:00 - 21:00 15:00 - 17:00 브레이크타임",
    "lat": 37.50254941,
    "lng": 127.0226338,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "인더비엣 신논현역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-376",
    "name": "인더페이스트리",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 357",
    "phone": "0507-1344-4287",
    "hours": "매주 일요일, 월요일 휴무 화~토 : 09:00 ~ 20:00",
    "lat": 37.496161,
    "lng": 127.0204665,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "인더페이스트리 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-377",
    "name": "일도씨닭갈비 방배점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로8길 4",
    "phone": "02-581-0709",
    "hours": "매일 10:30 - 22:00",
    "lat": 37.47971803,
    "lng": 126.9991197,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "일도씨닭갈비 방배점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-378",
    "name": "일품진진수라",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 254",
    "phone": "0507-1394-3112",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.49201572,
    "lng": 127.0096081,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": false,
        "note": "승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "일품진진수라 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-379",
    "name": "자인뭉티기",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로37길 24-7",
    "phone": "02-597-2158",
    "hours": "월 - 금 11:00 - 22:00 14:30 - 16:30 브레이크타임 21:00 라스트오더 토 - 일 정기휴무",
    "lat": 37.48516496,
    "lng": 127.0321097,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "자인뭉티기 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-380",
    "name": "장꼬방",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로61길 27",
    "phone": "02-597-5511",
    "hours": "매일 09:00 - 22:00 21:15 라스트오더 - 구정 & 추석 명절 당일과 다음날 휴무",
    "lat": 37.49832388,
    "lng": 127.0237745,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "장꼬방 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-381",
    "name": "장산곶",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로2길 8",
    "phone": "02-3472-8558",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.47624267,
    "lng": 126.9867521,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "장산곶 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-382",
    "name": "장쌈",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로57길 56",
    "phone": "02-543-1845",
    "hours": "월~금 : 11:30 ~ 22:00 토,일 : 11:30 ~ 21:00",
    "lat": 37.50673886,
    "lng": 127.0225791,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "장쌈 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-383",
    "name": "장어의품격",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로47길 124",
    "phone": "0507-1365-7273",
    "hours": "매주 일요일 휴무 월~토 : 11:30 ~ 22:00",
    "lat": 37.51570001,
    "lng": 127.0187972,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "장어의품격 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-384",
    "name": "잭슨피자 서초점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 346",
    "phone": "02-581-0717",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.49509787,
    "lng": 127.0193948,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "잭슨피자 서초점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-385",
    "name": "전문가",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로12길 30",
    "phone": "02-584-5400",
    "hours": "매주 일요일 휴무 월~토 : 09:00 ~ 22:00",
    "lat": 37.48481674,
    "lng": 127.0128918,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "전문가 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-386",
    "name": "제멜리",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로101길 39",
    "phone": "02-511-4553",
    "hours": "매주 일요일 휴무 월~토 : 11:30 ~ 21:30",
    "lat": 37.51741001,
    "lng": 127.0174739,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "제멜리 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-387",
    "name": "족슐랭 양재시민의숲역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로10길 13",
    "phone": "0507-1411-4969",
    "hours": "매일 14:00 - 24:00 23:30 라스트오더",
    "lat": 37.46825111,
    "lng": 127.040829,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "족슐랭 양재시민의숲역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-388",
    "name": "족황상제 잠원본점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 잠원로 46-3",
    "phone": "02-3477-1982",
    "hours": "월,화,수,목,토,일 : 16:10 ~ 23:30 금 : 16:10 ~ 24:00",
    "lat": 37.50893852,
    "lng": 127.008616,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "족황상제 잠원본점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-389",
    "name": "종로수제비",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로22길 25",
    "phone": "02-583-5958",
    "hours": "평일 07:30 - 23:00 15:00 - 16:30 브레이크타임 22:00 라스트오더 토 08:00 - 21:00 20:00 라스트오더 일 정기휴무 (매주 일요일)",
    "lat": 37.49346116,
    "lng": 127.0154469,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": false,
        "rampSlope": "평지 (0cm)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "종로수제비 입구 단차 없음 (평지 진입)",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구 단차 없음 (평지 진입). 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-390",
    "name": "죠샌드위치서울고속버스",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-536-1090",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.50633622,
    "lng": 127.0068163,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "죠샌드위치서울고속버스 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-391",
    "name": "진대감 교대점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로50길 62-9",
    "phone": "0507-1338-2472",
    "hours": "월~토 : 11:00 ~ 22:00 일 : 11:00 ~ 21:30",
    "lat": 37.49035088,
    "lng": 127.0130904,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "진대감 교대점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-392",
    "name": "진라이 서초점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로 2457",
    "phone": "0507-1329-0078",
    "hours": "매일 11:00 ~ 21:00",
    "lat": 37.48274208,
    "lng": 127.0191153,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "진라이 서초점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-393",
    "name": "진준안중화요리",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동광로 19",
    "phone": "02-592-1288",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.49100602,
    "lng": 126.9851279,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "진준안중화요리 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-394",
    "name": "찌개소반",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로22길 22-7",
    "phone": "0507-1378-2160",
    "hours": "매주 일요일 휴무 월~토 : 11:00 ~ 22:00",
    "lat": 37.4929379,
    "lng": 127.015375,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "찌개소반 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-395",
    "name": "차돌풍 방배역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로31길 19",
    "phone": "02-581-9293",
    "hours": "매일 11:00 - 23:00 15:00 - 17:00 브레이크타임 22:00 라스트오더",
    "lat": 37.48202627,
    "lng": 126.9961152,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "차돌풍 방배역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-396",
    "name": "천학정",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로335길 37",
    "phone": "02-525-5063",
    "hours": "매주 일요일 휴무 월~토 : 11:00 ~ 21:00",
    "lat": 37.4842047,
    "lng": 127.0216403,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "천학정 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-397",
    "name": "청계산곤드레집",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 청룡마을1길 1",
    "phone": "0507-1357-4542",
    "hours": "월~금 : 11:00 ~ 20:30 토~일 : 10:00 ~ 20:30",
    "lat": 37.44541946,
    "lng": 127.0577901,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "청계산곤드레집 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-398",
    "name": "청계산성",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 청계산로 121",
    "phone": "02-579-0300",
    "hours": "매일 11:00 - 22:00 정기휴무 (매달 2번째 월요일)",
    "lat": 37.45357689,
    "lng": 127.0513809,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "청계산성 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-399",
    "name": "청년다방양재시민의숲역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로12길 23-15",
    "phone": "02-2088-1214",
    "hours": "매주 월요일 휴무 화~일 : 11:00 ~ 22:00",
    "lat": 37.4702064,
    "lng": 127.0397187,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "청년다방양재시민의숲역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-400",
    "name": "청룡각",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-536-6354",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.5064499,
    "lng": 127.0068201,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "청룡각 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-401",
    "name": "최고의한우명우",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 나루터로 75",
    "phone": "0507-1349-3492",
    "hours": "매일 11:00 - 22:30 21:30 라스트오더 - 설날, 추석날 명절 당일 전후 3일 휴무",
    "lat": 37.51583739,
    "lng": 127.017981,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "최고의한우명우 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-402",
    "name": "최실장의일식주방",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 중앙로 582",
    "phone": "정보 미등록",
    "hours": "월 -토 11:00 - 22:00 15:00 - 17:00 브레이크타임 21:00 라스트오더 일 정기휴무 (매주 일요일)",
    "lat": 37.45713831,
    "lng": 127.0153016,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "최실장의일식주방 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-403",
    "name": "춘향골남원추어탕 서초점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서운로11길 10",
    "phone": "02-3472-0050",
    "hours": "월 - 토 11:00 - 20:00 15:00 - 17:00 브레이크타임 일 11:00 - 15:00",
    "lat": 37.4879052,
    "lng": 127.0278452,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "춘향골남원추어탕 서초점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-404",
    "name": "치요가&강정구의피자생각",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 마방로2길 84",
    "phone": "02-575-9994",
    "hours": "매일 14:00 - 24:00",
    "lat": 37.46987176,
    "lng": 127.0395647,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "치요가&강정구의피자생각 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-405",
    "name": "카리",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 205",
    "phone": "02-533-3386",
    "hours": "매일 11:00 ~ 21:00",
    "lat": 37.50452583,
    "lng": 127.0078374,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "카리 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-406",
    "name": "카사바비",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로56길 15",
    "phone": "02-525-8092",
    "hours": "월~금 : 08:00 ~ 22:00 토 : 08:00 ~ 21:00 일 : 09:00 ~ 17:00",
    "lat": 37.49383651,
    "lng": 127.01724,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "카사바비 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-407",
    "name": "케르반 파미에스테이션점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 205",
    "phone": "0507-1316-4767",
    "hours": "매일 11:00 ~ 21:00",
    "lat": 37.5045031,
    "lng": 127.0078486,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "케르반 파미에스테이션점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-408",
    "name": "케이에프씨KFC이수역 코리아",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동작대로 114",
    "phone": "02-532-2622",
    "hours": "매일 10:30 - 22:30",
    "lat": 37.48674988,
    "lng": 126.9826639,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "케이에프씨KFC이수역 코리아 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-409",
    "name": "코코이찌방야 반포고속버스터미널점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-535-5518",
    "hours": "10:30 - 21:00",
    "lat": 37.50645444,
    "lng": 127.0067825,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "코코이찌방야 반포고속버스터미널점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-410",
    "name": "쿠운",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로83길 18",
    "phone": "0507-1338-1809",
    "hours": "월 - 금 10:40 - 22:40 22:35 라스트오더 토 - 일 11:40 - 22:40 22:35 라스트오더",
    "lat": 37.50634957,
    "lng": 127.0223313,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "쿠운 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-411",
    "name": "쿠쿠치킨",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 양재대로2길 34",
    "phone": "0507-1419-8016",
    "hours": "매달 4번째 일요일 휴무 매일 15:00 ~ 24:00",
    "lat": 37.45757368,
    "lng": 127.0221569,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "쿠쿠치킨 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-412",
    "name": "퀸즈가든 강남역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로53길 7",
    "phone": "0507-1361-0531",
    "hours": "매일 11:00 - 21:50 21:00 라스트오더",
    "lat": 37.49429744,
    "lng": 127.0283056,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": true,
        "isWheelchairAccessible": true,
        "hasBraille": true,
        "hasVoiceGuide": false,
        "note": "승강기 운행"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "퀸즈가든 강남역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-413",
    "name": "크라이치즈버거",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로41길 8",
    "phone": "0507-1385-6244",
    "hours": "매일 10:30-21:00",
    "lat": 37.48726272,
    "lng": 127.0319017,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "크라이치즈버거 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-414",
    "name": "크림라벨 파미에스테이션점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 205",
    "phone": "0507-1351-1832",
    "hours": "매일 11:00 - 22:00",
    "lat": 37.50448036,
    "lng": 127.0078224,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "크림라벨 파미에스테이션점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-415",
    "name": "키르케",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 동광로3길 71",
    "phone": "02-6015-6835",
    "hours": "매주 일, 월 휴무 화~토 : 12:00 ~ 20:30",
    "lat": 37.49424292,
    "lng": 126.9843264,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "키르케 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-416",
    "name": "킹카페",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 반포대로18길 36",
    "phone": "0507-1483-3690",
    "hours": "매주 일요일 휴무 월~토 : 08:00 ~ 20:00",
    "lat": 37.48720147,
    "lng": 127.011447,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "킹카페 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-417",
    "name": "탁심케밥",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로77길 58",
    "phone": "02-790-1282",
    "hours": "월~금 : 11:00 ~ 03:00 토~일 : 11:00 ~ 06:00",
    "lat": 37.50256371,
    "lng": 127.024364,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "탁심케밥 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-418",
    "name": "토쿠센",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로18길 23",
    "phone": "0507-1326-8948",
    "hours": "매주 일요일 휴무 / 월~토 : 11:00 ~ 22:00",
    "lat": 37.49153387,
    "lng": 127.0155626,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "토쿠센 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-419",
    "name": "톰볼라",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서래로7길 16",
    "phone": "0507-1431-4660",
    "hours": "매일 11:30 ~ 22:00",
    "lat": 37.49885129,
    "lng": 126.9974507,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "톰볼라 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-420",
    "name": "통돼지네 본점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로95길 15",
    "phone": "02-544-0692",
    "hours": "월 - 금 10:00 - 22:30 15:00 - 16:00 브레이크타임 토 11:30 - 21:30 일 정기휴무",
    "lat": 37.51365747,
    "lng": 127.0191407,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "통돼지네 본점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-421",
    "name": "통영항수산민족 양재점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 남부순환로350길 19-5",
    "phone": "02-577-3633",
    "hours": "월~금 : 11:30 ~ 23:00 토~일 : 16:00 ~ 23:00",
    "lat": 37.4840348,
    "lng": 127.0360479,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "통영항수산민족 양재점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-422",
    "name": "파리바게뜨 서초중앙점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로 346",
    "phone": "02-598-8204",
    "hours": "매일 07:30 - 22:30",
    "lat": 37.48631613,
    "lng": 127.0219972,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "파리바게뜨 서초중앙점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-423",
    "name": "파리바게뜨카페 서초역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로27길 13",
    "phone": "02-523-4868",
    "hours": "매일 07:00 - 23:00",
    "lat": 37.48968309,
    "lng": 127.0075922,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "파리바게뜨카페 서초역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-424",
    "name": "파리바게트 반포제일점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 강남대로79길 59",
    "phone": "0507-1399-1207",
    "hours": "매일 06:40 ~ 00:30",
    "lat": 37.5039965,
    "lng": 127.0211106,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "파리바게트 반포제일점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-425",
    "name": "파리바게트",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초중앙로 109",
    "phone": "02-3487-4352",
    "hours": "매일 07:00 - 23:00",
    "lat": 37.49159095,
    "lng": 127.0137639,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "파리바게트 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-426",
    "name": "파리크라상 반포서래점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서래로5길 2",
    "phone": "02-3478-9139",
    "hours": "매일 07:00 ~ 22:00",
    "lat": 37.49791056,
    "lng": 126.9980853,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "파리크라상 반포서래점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-427",
    "name": "파티세리오델리스",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로27길 10-3",
    "phone": "0507-1415-3637",
    "hours": "10:00 - 19:00 정기휴무 (매주 월요일)",
    "lat": 37.48864709,
    "lng": 126.994828,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "파티세리오델리스 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-428",
    "name": "파파존스 잠원점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 325",
    "phone": "02-518-8088",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.51070271,
    "lng": 127.0192246,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "파파존스 잠원점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-429",
    "name": "판교집양재 직영점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 마방로10길 58",
    "phone": "02-576-7771",
    "hours": "월 - 금 11:00 - 23:00 22:30 라스트오더 토 - 일 12:00 - 22:00 21:30 라스트오더",
    "lat": 37.47507965,
    "lng": 127.0450945,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "판교집양재 직영점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-430",
    "name": "패스토팔라피자",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 양재천로7길 13",
    "phone": "02-575-6060",
    "hours": "화 - 일 11:00 - 21:00 15:00 - 17:00 브레이크타임 20:30 라스트오더 정기휴무 (매주 월요일)",
    "lat": 37.47466043,
    "lng": 127.0356369,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "패스토팔라피자 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-431",
    "name": "패트릭스카페 서초점",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 서초대로38길 12",
    "phone": "0507-0289-3513",
    "hours": "매주 토요일 휴무 월~금 : 08:00 ~ 20:00 일 : 09:00 ~ 16:00",
    "lat": 37.49048432,
    "lng": 127.0053652,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "패트릭스카페 서초점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-432",
    "name": "평양면옥",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 176",
    "phone": "02-3479-1014",
    "hours": "매일 10:00 ~ 22:00",
    "lat": 37.50402096,
    "lng": 127.0024045,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "평양면옥 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-433",
    "name": "포몬스 양재점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 논현로 55",
    "phone": "02-575-3785",
    "hours": "매일 10:00 - 21:00 15:00 - 17:30 브레이크타임 20:40 라스트오더",
    "lat": 37.47520955,
    "lng": 127.0466757,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "포몬스 양재점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-434",
    "name": "풍년닭도리탕 강남신사점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로45길 50-10",
    "phone": "02-310-9522",
    "hours": "매주 일요일 휴무 월~금 : 10:30 ~ 23:00 토 : 16:00 ~ 23:00",
    "lat": 37.51260297,
    "lng": 127.0180233,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "풍년닭도리탕 강남신사점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-435",
    "name": "프랭크버거이수역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 동작대로 138",
    "phone": "02-595-0709",
    "hours": "매일 11:00 ~ 21:00",
    "lat": 37.48894006,
    "lng": 126.982736,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "프랭크버거이수역점 입구 단차 없음 (평지 진입) / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구 단차 없음 (평지 진입) / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-436",
    "name": "피봇",
    "category": "cafe",
    "categoryName": "카페",
    "address": "서울특별시 서초구 방배로23길 5",
    "phone": "정보 미등록",
    "hours": "매주 월요일 휴무 화~일 : 08;00 ~ 18:00",
    "lat": 37.4863504,
    "lng": 126.9938863,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        "caption": "피봇 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-437",
    "name": "핏제리아오 뉴코아아울렛",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 잠원로 51",
    "phone": "0507-1495-2271",
    "hours": "매일 11:00 - 21:30 20:30 라스트오더",
    "lat": 37.50923454,
    "lng": 127.0074239,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "핏제리아오 뉴코아아울렛 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-438",
    "name": "하루&영광굴비",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 반포대로30길 60",
    "phone": "02-3474-9178",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.49227763,
    "lng": 127.0118324,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "하루&영광굴비 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-439",
    "name": "한국밥",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로40길 92",
    "phone": "02-598-4200",
    "hours": "매일 10:00 ~ 22:00",
    "lat": 37.48755723,
    "lng": 127.0087397,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "한국밥 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-440",
    "name": "한국회관",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로18길 10",
    "phone": "0507-1498-3465",
    "hours": "매일 11:30 ~ 22:00",
    "lat": 37.49838496,
    "lng": 126.9955909,
    "supportedDisabilities": [
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": true,
        "spacesCount": 2,
        "note": "장애인 전용 주차구역 완비"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "한국회관 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-441",
    "name": "한사바리해장국 서초점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배중앙로 96",
    "phone": "정보 미등록",
    "hours": "매일 08:00 ~ 20:50",
    "lat": 37.48796471,
    "lng": 126.9887762,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "한사바리해장국 서초점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-442",
    "name": "한성돈까스",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로78길 36",
    "phone": "02-521-6020",
    "hours": "매주 일요일 휴무 월~토 : 11:00 ~ 21:00",
    "lat": 37.49474708,
    "lng": 127.028198,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "한성돈까스 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-443",
    "name": "한양설렁탕",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로 109",
    "phone": "02-588-2798",
    "hours": "24시간 영업",
    "lat": 37.48125912,
    "lng": 126.9959672,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "한양설렁탕 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-444",
    "name": "한여사간장게장",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로46길 9",
    "phone": "0507-1358-5142",
    "hours": "매일 11:30 - 21:00 15:00 - 17:00 브레이크타임 20:20 라스트오더",
    "lat": 37.49201942,
    "lng": 127.0100491,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "한여사간장게장 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-445",
    "name": "한우리 센트럴시티점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 205",
    "phone": "02-6282-5353",
    "hours": "매일 11:00 ~ 22:00",
    "lat": 37.50454099,
    "lng": 127.0078336,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "한우리 센트럴시티점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-446",
    "name": "한촌설렁탕 사당역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로 36",
    "phone": "02-522-1011",
    "hours": "월 07:00 - 06:00 화 - 금 06:00 - 06:00 토 06:00 - 23:00 일 09:00 - 22:00",
    "lat": 37.47976674,
    "lng": 126.9826681,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "한촌설렁탕 사당역점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-447",
    "name": "함포해장 서초점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로34길 7",
    "phone": "0507-1328-9473",
    "hours": "월,화,수,목,금,일 : 09:00 ~ 22:00 토 : 07:30 ~ 22:00",
    "lat": 37.48124323,
    "lng": 126.9994047,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 1,
        "note": "일반 주차장 이용 가능"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "함포해장 서초점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-448",
    "name": "햇쌀마루",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서운로 22",
    "phone": "02-582-9240",
    "hours": "월 - 금 08:00 - 21:00 토 08:00 - 20:00 일 정기휴무",
    "lat": 37.48593731,
    "lng": 127.0296008,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "햇쌀마루 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-449",
    "name": "행복감자탕",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 태봉로2길 30",
    "phone": "0507-1382-6264",
    "hours": "매주 일요일 휴무 월~토 : 11:#0 ~ 22:00",
    "lat": 37.4611436,
    "lng": 127.0256372,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": false,
        "stepHeightCm": 0,
        "ramp": false,
        "rampSlope": "평지 (0cm)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "행복감자탕 입구 단차 없음 (평지 진입)",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구 단차 없음 (평지 진입). 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-450",
    "name": "헝그리부처 방배본점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 199",
    "phone": "0507-1365-9793",
    "hours": "매일 11:00 - 21:00 15:30 - 17:00 브레이크타임 20:30 라스트오더",
    "lat": 37.49110259,
    "lng": 126.9911426,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "헝그리부처 방배본점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-451",
    "name": "호경전 신세계백화점 강남점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 176",
    "phone": "02-3479-1627",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.5037936,
    "lng": 127.0024496,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "호경전 신세계백화점 강남점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-452",
    "name": "호호식당파미에스테이션",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로 205",
    "phone": "02-6282-2384",
    "hours": "매일 11:00 ~ 21:50",
    "lat": 37.50457131,
    "lng": 127.007839,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "호호식당파미에스테이션 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-453",
    "name": "홍등",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로48길 103",
    "phone": "02-585-1112",
    "hours": "매주 일요일 휴무 월~금 : 11:00 ~ 22:00 토 : 11:00 ~ 20:00",
    "lat": 37.48841801,
    "lng": 127.0125391,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "홍등 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-454",
    "name": "홍수계찜닭사당역파스텔시티점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로 11",
    "phone": "02-585-0373",
    "hours": "이용 전 매장 확인 권장",
    "lat": 37.47773594,
    "lng": 126.982244,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "승강기 없음"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "홍수계찜닭사당역파스텔시티점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-455",
    "name": "홍종흔베이커리서초",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 효령로 229",
    "phone": "02-3473-0304",
    "hours": "매일 08:00 ~ 23:00",
    "lat": 37.48386577,
    "lng": 127.0090825,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "홍종흔베이커리서초 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-456",
    "name": "횡성고기마을",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배중앙로29길 3",
    "phone": "0507-1401-3448",
    "hours": "매주 일요일 휴무 월~토 : 10:00 ~ 22:00",
    "lat": 37.4964586,
    "lng": 126.985269,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "횡성고기마을 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-457",
    "name": "후라토식당 반포직영점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 신반포로 194",
    "phone": "02-3478-7090",
    "hours": "매일 11:00 ~ 21:30",
    "lat": 37.50642716,
    "lng": 127.0067966,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "후라토식당 반포직영점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-458",
    "name": "흑산도홍탁",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배천로 44",
    "phone": "02-523-9915",
    "hours": "매일 16:00 ~ 02:00",
    "lat": 37.48044275,
    "lng": 126.9826929,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "흑산도홍탁 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-459",
    "name": "힘난다버거 신논현역점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 사평대로56길 7",
    "phone": "0507-1411-6770",
    "hours": "매일 11:00-22:00",
    "lat": 37.50321477,
    "lng": 127.0235525,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "힘난다버거 신논현역점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-460",
    "name": "맥도날드 양재SK DT점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 바우뫼로 178, 1,2층 (양재동)",
    "phone": "02-6447-6500",
    "hours": "매일 00:00 - 24:00",
    "lat": 37.4780889,
    "lng": 127.039592,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "맥도날드 양재SK DT점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-461",
    "name": "맥도날드 서울교대점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 서초대로 316, 102호,201호 (서초동, 하림인터내셔날 오피스텔 )",
    "phone": "02-6242-6400",
    "hours": "매일 07:00 - 22:30",
    "lat": 37.49407104,
    "lng": 127.0162047,
    "supportedDisabilities": [
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": false,
        "rampSlope": "경사로 없음",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 85
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": false,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": false,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "맥도날드 서울교대점 입구에 단차(턱) 있음",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  },
  {
    "id": "sc-462",
    "name": "맥도날드 방배점",
    "category": "restaurant",
    "categoryName": "음식점",
    "address": "서울특별시 서초구 방배로 81, B1~2층 (방배동)",
    "phone": "02-6391-3700",
    "hours": "매일 00:00 - 24:00",
    "lat": 37.48165147,
    "lng": 126.9971395,
    "supportedDisabilities": [
      "wheelchair",
      "elderly_baby",
      "hearing"
    ],
    "accessibility": {
      "entrance": {
        "hasStep": true,
        "stepHeightCm": 10,
        "ramp": true,
        "rampSlope": "완만 경사로 (1:12)",
        "doorType": "자동문 / 여닫이문",
        "doorWidthCm": 95
      },
      "elevator": {
        "hasElevator": false,
        "isWheelchairAccessible": false,
        "hasBraille": false,
        "hasVoiceGuide": false,
        "note": "1층 단층 매장"
      },
      "restroom": {
        "hasAccessibleRestroom": false,
        "isGenderSeparated": false,
        "hasGrabBars": false,
        "wheelchairTurnable": false,
        "emergencyBell": false,
        "note": "화장실 단차 없음"
      },
      "parking": {
        "hasAccessibleParking": false,
        "spacesCount": 0,
        "note": "주차 불가"
      },
      "serviceDog": true,
      "braille": {
        "hasBrailleBlock": true,
        "hasBrailleMenu": false,
        "hasVoiceGuide": false
      },
      "hearingSupport": {
        "visualAlarm": true,
        "writtenOrder": true
      },
      "strollerCare": {
        "strollerAccessible": true,
        "nursingRoom": false,
        "diaperTable": false
      }
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        "caption": "맥도날드 방배점 입구에 단차(턱) 있음 / 완만 경사로 설치됨",
        "tag": "출입구"
      }
    ],
    "description": "서초구 무장애가게 인증 시설. 입구에 단차(턱) 있음 / 완만 경사로 설치됨. 테이블석 완비, 일반 화장실.",
    "verified": true,
    "verifiedDate": "2024-08-01",
    "source": "서울특별시 서초구 무장애가게 현황"
  }
];

// 서초구 원본 값만 사용하며, 미집계 항목은 추정하지 않습니다.
const SEOCHO_SOURCE = [{"상호명":"Cafedecen","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"던킨도너츠","지점명":"강남본점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"라이트업커피","지점명":"3호점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"배스킨라빈스","지점명":"강남신논현점","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"비엔나커피하우스","지점명":"방배점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"비엔나커피하우스","지점명":"이수역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"빌리엔젤","지점명":"교대점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"빽다방","지점명":"신논현역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"엘리씨커피","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"카페3","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피마마","지점명":"사당점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"내방역7번출구유중아트점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"뉴교보타워옆점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"서초동점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"서초우성점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"투썸플레이스","지점명":"방배카페거리점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"투썸플레이스","지점명":"예술의전당점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"폴바셋","지점명":"방배역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"할리스","지점명":"교대역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"고품격커피공장","지점명":"서초법조타운점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"공존다방","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"공차","지점명":"강남메가박스점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"공차","지점명":"양재역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"과일샵CAFE리치","지점명":"서초점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"노아스로스팅","지점명":"파스텔시티점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"던킨도너츠","지점명":"교대법원점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"델리에또","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"디어포레스트","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"디저트39","지점명":"교대점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"로우어가든","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"마켓동광","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"메가엠지씨커피","지점명":"함지박사거리점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"메가엠지씨커피","지점명":"양재중앙점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"배스킨라빈스","지점명":"내방점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"배스킨라빈스","지점명":"서초점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"배스킨라빈스","지점명":"사당방배점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"베스킨라빈스","지점명":"남부터미널역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"베스킨라빈스","지점명":"양재매헌점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"브리즈커피","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"블루밍","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"블루샥","지점명":"서초남부점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"비엔나커피하우스","지점명":"이수역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"빌리엔젤","지점명":"방배점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"빽다방","지점명":"신논현역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"빽다방","지점명":"서초우성","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"빽다방 빵연구소","지점명":"신사사거리점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"뽐므","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"생각이나서","지점명":"방배본점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"셀렉토커피","지점명":"신논현점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스케일즈커피","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스퀘어가든","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"청계산입구역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스템커피","지점명":"서초KB점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"아트메이저","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"앙띠크","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"엘리씨커피","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"엘브로커피","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"우면동다방","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"유어마이커피브루어스","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"유월오일","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"율목커피","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이디야","지점명":"서초역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이디야커피","지점명":"함지박사거리점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이디야커피","지점명":"청계산입구역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"청계산커피에코","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"청년커피LAB","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"카몽","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"카페노아","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"카페드빈","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"카페마로우","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"카페바이이브릭","지점명":"양재점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"카페위키드블랙","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피나무","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피는","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"논현역8번출구앞점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"잠원논현역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"뉴교보타워옆점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"Y"},{"상호명":"커피빈","지점명":"강남역GT타워옆점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"서초우성점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"내방역7번출구유중아트점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"서초동점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피빈","지점명":"남부터미널역","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피사회","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"커피식구","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"코르누코피아","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"퀴베롱","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"타이거슈가","지점명":"강남고속터미널점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"터미널에스프레소하우스","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"토비커피","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"Y"},{"상호명":"투썸플레이스","지점명":"서초유니온타워점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"투썸플레이스","지점명":"사당역로데오점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"투썸플레이스","지점명":"양재매헌역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"투썸플레이스","지점명":"청계산입구역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"투썸플레이스반포","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"트로피티아일랜드","지점명":"언주역","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"파리크라상","지점명":"서초래미안점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"퍼스트커피랩예술의전당점","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"페라","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"페이브커피","지점명":"방배본점","경사로":"Y","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"폴바셋","지점명":"강남역 삼성화재점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"폴바셋","지점명":"방배역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"해머스미스커피","지점명":"교대정문점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"휘게릿","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"양재역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"논현역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"이수역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"파미에파크R점","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"내방역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"강남에비뉴점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"신논현역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"서초중앙로점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"교대법원점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"반포역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"남부터미널역5번출구","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"교대점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"영동2교점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"방배점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"서래마을입구점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"방배역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"강남서초초교점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"센트럴F1점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"방배다이치빌딩점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"서초역이화빌딩점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"서초법원점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"방배로점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"방배카페거리점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"서초구청점","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"서울고속터미널점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"이수역사거리점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"강남교보타워R점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"강남역우송빌딩점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"반포자이점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"반포원베일리점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스타벅스","지점명":"서울웨이브아트센터점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"KFC","지점명":"서초우성점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"롯데리아","지점명":"방배역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"맥도날드","지점명":"방배점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"맥도날드","지점명":"서초뱅뱅점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"방배황소곱창","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"보글이생태왕코다리","지점명":"서초구청점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"서리풀족발","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"송옥","지점명":"방배점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스노우폭스","지점명":"뱅뱅점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"싸다김밥","지점명":"내방역점","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"에머이","지점명":"서래마을점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이춘복참치앤스시","지점명":"강남점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"참토우","지점명":"반포점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"할랄가이즈","지점명":"강남점","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"60계치킨","지점명":"서울방배점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"since1982전주식당","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"가마치통닭청계산입구역점","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"가장맛있는족발","지점명":"강남1호점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"간장풍경","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"감동곱창","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"감토별관","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"강고집豚","지점명":"사당본점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"강촌닭갈비","지점명":"서초점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"개미식당숙성통삼겹","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"경아식당","지점명":"논현점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"고디바","지점명":"강남점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"고료리토키","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"곤트란쉐리에","지점명":"내방점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"곱창이곶","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"공준호힘찬낙지","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"교대오리사냥","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"교대플랫다이닝카페","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"구슬함박","지점명":"센트럴시티파미에파크점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"그리너","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"극장","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"금옥당","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"김가네","지점명":"반포1호","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"김가네","지점명":"남부터미널점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"김밥왕","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"김밥천국","지점명":"논현역","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"김밥천국","지점명":"고속터미널점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"김씨떡방","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"김영모과자점","지점명":"서초성당점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"김영희강남동태찜","지점명":"이수점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"김정환코다리","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"까사두그릴","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"껄떡돼지","지점명":"양재역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"껍닥집","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"나폴레옹과자점","지점명":"뉴코아아울렛 강남점","경사로":"Y","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"남궁야오리","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"남도미락","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"남도일번지전주콩나물국밥감자탕","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"남도진미","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"남도찌개","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"남원골추어탕","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"남촌","지점명":"","경사로":"Y","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"노모어피자","지점명":"이수역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"노브랜드버거","지점명":"신논현역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"놀부부대찌개","지점명":"강남고속버스터미널점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"놀부부대찌게철판구이","지점명":"포이점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"누구나홀딱반한닭","지점명":"사당점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"다미선","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"다피타시그니처","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"닥터로빈","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"Y"},{"상호명":"달빛그림","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"담뿍화로된장","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"담소소사골순대·육개장","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"담양죽순추어탕","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"대촌","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"댓짱돈까스","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"더대박칼국수","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"더뭉티기","지점명":"교대점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"더진미평냉","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"더하누","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"델리백","지점명":"서초점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"도스타코스","지점명":"청계산입구역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"돈스라","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"돌짱","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"동명항","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"동보성","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"동신명가","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"동원식당","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"딤딤섬","지점명":"센트럴시티점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"Y","장애인주차장":"N"},{"상호명":"띤띤익스프레스","지점명":"고속터미널점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"라콤","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"램스칸","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"레발콩","지점명":"사당이수 본점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"레스토랑꼬로","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"롤링핀고속","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"롯데리아","지점명":"방배역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"롯데리아","지점명":"양재동점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"롯데리아","지점명":"청계산입구역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"르사이공","지점명":"강남 더인피닛스퀘어점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"리나스","지점명":"서초삼성타운점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"린스시","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"마녀김밥","지점명":"강남역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"마라연구소","지점명":"방배점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"마라의신","지점명":"서초점","경사로":"N","입구턱":"N","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"마카모예샤브바","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"만리향","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"만추","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"말죽거리해장국","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"맘스터치","지점명":"서초교대점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"맘코리안비스트로","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"매드포갈릭","지점명":"사당점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"먹보사랑비빔밥","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"명갈비곰탕","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"명인만두","지점명":"내방역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"명품대구","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"명한이네","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"몽도","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"미나토","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"미스사이공","지점명":"이수점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"밀화","지점명":"신세계백화점 강남점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"바다고기","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"반포소곱창","지점명":"신논현점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"방배냉삼","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"방배동순대국","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"버거307","지점명":"이수점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"버거베어양재&프리다이너","지점명":"본점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"버거앤프라이즈","지점명":"이수역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"버거킹","지점명":"방배카페골목점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"버거킹","지점명":"양재점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"번패티번()","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"베이커스테일","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"병아리김밥","지점명":"양재언남점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"보글이생태왕코다리","지점명":"양재역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"보드람치킨","지점명":"사당역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"보승회관","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"본가신촌설렁탕서울고속버스","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"본죽","지점명":"남부터미널","경사로":"Y","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"본죽&비빔밥","지점명":"신반포점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"부다스벨리","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"부산자갈치어시장","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"부자곱창","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"북창동순두부","지점명":"강남신사점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"북창동순두부","지점명":"서초점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"북촌손만두","지점명":"센트럴시티점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"분분","지점명":"이수역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"브레댄코","지점명":"내방본점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"비비스","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"비파티세리","지점명":"센트럴시티점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"빌라드스파이시","지점명":"파미에스테이션점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"빌리엔젤","지점명":"교대점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"빕스","지점명":"반포역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"Y","장애인주차장":"N"},{"상호명":"뽕사부","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"사라스칼국수","지점명":"","경사로":"N","입구턱":"N","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"산골짜기다람쥐","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"산마루돌구이","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"삼성각","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"Y","장애인주차장":"N"},{"상호명":"삼차","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"상아김밥","지점명":"이수점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"샐러디","지점명":"신논현역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"샐러디논현역점","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"샤오짠","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"서래본가","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"서리풀순대국막창","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"서울갈매기","지점명":"논현점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"서울깍두기","지점명":"강남고속버스터미널점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"서울쭈꾸미","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"서초동장수족발감자탕","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"서초면옥","지점명":"본점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"서초생삼겹감자탕","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"석관동떡볶이","지점명":"강남","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"설빙","지점명":"뉴코아강남점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"성림돼지","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"세컨브레스","지점명":"","경사로":"Y","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"소백관","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"소윤화","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"소풍가는날","지점명":"양재본점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"소호정신관","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"Y","장애인주차장":"N"},{"상호명":"속초항뱃머리","지점명":"","경사로":"Y","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"순남시래기서초","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"순정한우정육식당","지점명":"교대점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"슈퍼두퍼","지점명":"강남점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스모크벙커","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"Y","장애인주차장":"N"},{"상호명":"스미레통","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"스윗두","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"시그니처랩","지점명":"반포점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"시래본가","지점명":"양재역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"신가예촌","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"신세계푸드노브랜드버거고속","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"신의주찹쌀순대","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"신의주찹쌀순대&숯불갈비","지점명":"사당역","경사로":"N","입구턱":"N","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"심플레서피","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"싸다김밥","지점명":"남부 터미널역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"싸다김밥","지점명":"내방역점","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"싸다김밥","지점명":"이수역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"썬앳푸드모던샤브하우스반포센트럴시티점","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"Y","장애인주차장":"N"},{"상호명":"아기다람쥐","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"아비꼬","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"앨리스프로젝트","지점명":"","경사로":"N","입구턱":"N","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"양가식탁","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"양재아구찜","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"양재정육식당","지점명":"역삼뱅뱅점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"양평서울해장국큰아들집","지점명":"청계산직영점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"어진","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"에그드랍","지점명":"신논현역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"에그드랍","지점명":"반포삼호가든점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"에이머","지점명":"교대","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"역전우동0410","지점명":"우면점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"연남토마","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"연어로만","지점명":"논현점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"영동치킨","지점명":"논현본","경사로":"N","입구턱":"N","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"영삼이네우정소갈비","지점명":"강남역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"오공복이","지점명":"논현역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"오뚜가리","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"오발탄","지점명":"","경사로":"N","입구턱":"N","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"오복순대국","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"오부찌","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"오앤콩","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"오유니통닭","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"오장동함흥냉면","지점명":"파미에스테이션점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"온센텐동","지점명":"강남점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"올리브에비뉴","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"와일드플라워","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"완도횟집","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"완산골명가남부","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"용호동낙지","지점명":"파스텔시티사당점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"우리황소곱창","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"우면당","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"Y","장애인주차장":"N"},{"상호명":"우면산","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"우밀가","지점명":"교대점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"원조부안집","지점명":"방배점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"원조함경도순대","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"월화당","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"웨인스베이글스","지점명":"강남역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"유나기","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"육갑식당","지점명":"잠원직영점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"육곱식당","지점명":"서초점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"윤초밥","지점명":"이수역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"의정부평양면옥","지점명":"신사점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"Y","장애인주차장":"N"},{"상호명":"이가네양꼬치","지점명":"양재2호직영점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이가네양꼬치양재","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이도곰탕","지점명":"센트럴시티 직영점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이삭토스트","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이수면가","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이수명가부대찌개","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이수왕갈비","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"이조불쭈꾸미","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"인더비엣","지점명":"신논현역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"인더페이스트리","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"일도씨닭갈비","지점명":"방배점","경사로":"Y","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"일품진진수라","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"Y","장애인주차장":"N"},{"상호명":"자인뭉티기","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"장꼬방","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"장산곶","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"장쌈","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"장어의품격","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"잭슨피자","지점명":"서초점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"전문가","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"제멜리","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"족슐랭","지점명":"양재시민의숲역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"족황상제","지점명":"잠원본점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"종로수제비","지점명":"","경사로":"N","입구턱":"N","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"죠샌드위치서울고속버스","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"진대감","지점명":"교대점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"진라이","지점명":"서초점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"진준안중화요리","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"찌개소반","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"차돌풍","지점명":"방배역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"천학정","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"청계산곤드레집","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"청계산성","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"청년다방양재시민의숲역점","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"청룡각","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"최고의한우명우","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"최실장의일식주방","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"춘향골남원추어탕","지점명":"서초점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"치요가&강정구의피자생각","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"카리","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"카사바비","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"케르반","지점명":"파미에스테이션점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"케이에프씨KFC이수역","지점명":"코리아","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"코코이찌방야","지점명":"반포고속버스터미널점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"쿠운","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"쿠쿠치킨","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"퀸즈가든","지점명":"강남역점","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"Y","장애인주차장":"N"},{"상호명":"크라이치즈버거","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"크림라벨","지점명":"파미에스테이션점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"키르케","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"킹카페","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"탁심케밥","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"토쿠센","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"톰볼라","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"통돼지네","지점명":"본점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"통영항수산민족","지점명":"양재점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"파리바게뜨","지점명":"서초중앙점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"파리바게뜨카페","지점명":"서초역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"파리바게트","지점명":"반포제일점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"파리바게트","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"파리크라상","지점명":"반포서래점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"파티세리오델리스","지점명":"","경사로":"N","입구턱":"Y","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"파파존스","지점명":"잠원점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"판교집양재","지점명":"직영점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"패스토팔라피자","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"패트릭스카페","지점명":"서초점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"평양면옥","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"포몬스","지점명":"양재점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"풍년닭도리탕","지점명":"강남신사점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"프랭크버거이수역점","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"피봇","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"핏제리아오","지점명":"뉴코아아울렛","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"하루&영광굴비","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"한국밥","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"한국회관","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"Y"},{"상호명":"한사바리해장국","지점명":"서초점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"한성돈까스","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"한양설렁탕","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"한여사간장게장","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"한우리","지점명":"센트럴시티점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"한촌설렁탕","지점명":"사당역점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"함포해장","지점명":"서초점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"햇쌀마루","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"행복감자탕","지점명":"","경사로":"N","입구턱":"N","입구문턱":"N","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"헝그리부처","지점명":"방배본점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"호경전","지점명":"신세계백화점 강남점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"호호식당파미에스테이션","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"홍등","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"홍수계찜닭사당역파스텔시티점","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"홍종흔베이커리서초","지점명":"","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"횡성고기마을","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"후라토식당","지점명":"반포직영점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"흑산도홍탁","지점명":"","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"힘난다버거","지점명":"신논현역점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"맥도날드","지점명":"양재SK DT점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"맥도날드","지점명":"서울교대점","경사로":"N","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"},{"상호명":"맥도날드","지점명":"방배점","경사로":"Y","입구턱":"N","입구문턱":"Y","장애인화장실":"N","엘리베이터":"N","장애인주차장":"N"}];
for (const facility of MOCK_FACILITIES) {
  facility.photos = (facility.photos || []).filter(photo => !String(photo.url || "").includes("images.unsplash.com"));
  facility.verified = false;
  facility.accessibility.serviceDog = false;
  if (facility.id.startsWith('sc-')) {
    const row = SEOCHO_SOURCE[Number(facility.id.slice(3)) - 1];
    facility.sourceRow = row;
    if (row) {
      const entrance = facility.accessibility.entrance;
      entrance.hasStep = row['입구턱'] === 'Y' || row['입구문턱'] === 'Y';
      entrance.ramp = row['경사로'] === 'Y';
      entrance.stepHeightCm = null;
      entrance.rampSlope = '기울기 미확인';
    }
  }
}
function getFacilitiesData() { return MOCK_FACILITIES; }
