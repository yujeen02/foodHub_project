# 기능 중심 프론트엔드 구조

## 상황

Next.js App Router의 라우트 파일과 화면 기능 코드가 한 곳에 섞이면, Spring API 전환이나 기능 확장 때 책임을 구분하기 어려워진다.

## 결정

`app/`에는 라우트 진입점만 두고, 실제 화면과 도메인 코드는 `src/features/<feature-name>/`에 둔다. 식당 상세 기능의 내부 이름은 `restaurant-detail`을 사용한다.

## 영향

라우트 변경과 기능 구현을 독립적으로 다룰 수 있다. 기능이 커지면 해당 feature 아래에 `components`, `hooks`, `api`, `types`를 추가한다. 공통 코드는 두 기능 이상에서 실제로 재사용될 때만 `src/shared/`로 이동한다.
