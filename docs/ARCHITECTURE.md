# FoodHub 아키텍처

## 목표 구조

```text
foodHub_project/
├─ frontend/                 # Next.js App Router + Tailwind CSS
│  ├─ app/                    # URL 라우트 진입점만 둔다
│  └─ src/features/          # 기능별 화면과 로직
├─ backend/                  # 예정: Spring Boot + MySQL API
├─ c-http-server/            # 예정: C 소켓·HTTP 학습 서버
├─ models/, route/, ...       # 전환 중인 기존 Express 서버
└─ docs/                     # 제품·구조·개발 문서
```

## 책임

- Next.js: 페이지 렌더링, 사용자 입력, API 호출, 화면 상태
- Spring Boot: 인증, 비즈니스 로직, 입력 검증, MySQL 접근, 이미지 API
- C HTTP 서버: 소켓과 HTTP 원리 학습. 서비스 핵심 API의 운영 서버로 사용하지 않는다.
- MySQL: 맛집과 사용자 관련 영속 데이터

## 현재 전환 상태

현재 Next.js는 기존 Express API를 호출한다. Spring Boot API가 기능별로 완성될 때마다 Next.js의 연결 대상을 교체한다. Express를 먼저 삭제하지 않고 API 동작이 대체된 뒤 제거한다.

## 폴더 규칙

- `app/`에는 `page.jsx`, `layout.jsx` 같은 라우트 파일만 둔다.
- 화면과 도메인 로직은 `src/features/<feature-name>/`에 둔다.
- 식당 상세 기능 이름은 `restaurant-detail`을 사용한다. URL `/detail/[id]`와 내부 코드 이름은 달라도 된다.
- 공통 UI가 실제로 두 개 이상의 기능에서 사용될 때만 `src/shared/`로 이동한다.
