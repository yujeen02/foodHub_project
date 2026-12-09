# 개발 워크플로

## 작업 시작 전

1. 루트 `AGENTS.md`와 관련 문서를 읽는다.
2. 작업 범위를 작은 단위로 정의한다.
3. 기존 구현과 API 계약을 확인한다.
4. 명세에 없는 선택이 필요하면 작업 전에 사용자에게 알린다.

## 브랜치

작업 단위마다 기능 브랜치를 사용한다.

```text
main
└─ feat/spring-food-list
└─ feat/restaurant-bookmark
└─ fix/admin-upload-validation
```

브랜치 이름은 `feat/`, `fix/`, `refactor/`, `docs/`, `chore/` 중 하나로 시작한다.

## 커밋

커밋은 하나의 목적만 포함하고 Conventional Commits 형식을 따른다.

```text
feat(frontend): add restaurant search result state
fix(api): validate restaurant id before query
refactor(detail): move page logic into feature module
docs: record Spring API migration plan
chore(frontend): configure Tailwind PostCSS plugin
```

제목은 영어 동사로 시작하고 72자 이내로 작성한다. 구현과 무관한 포맷 변경이나 대규모 파일 이동을 같은 커밋에 섞지 않는다.

## 명세 갱신

- 기능 범위가 바뀌면 `PRODUCT_SPEC.md`를 갱신한다.
- 폴더·API·기술 책임이 바뀌면 `ARCHITECTURE.md`를 갱신한다.
- 중요한 기술 선택은 `docs/decisions/YYYY-MM-DD-짧은-이름.md`에 기록한다.

## 검증

프론트엔드 변경:

```powershell
cd frontend
npm run build
npm run test:smoke
```

백엔드 변경은 단위 테스트와 API 통합 테스트를 실행한다. 검증하지 못한 외부 의존성(DB, 지도 키, 인증)은 최종 보고에 명시한다.

## 작업 보고

최종 보고에는 변경 내용, 선택 이유, 실행한 검증, 남은 제한 사항과 관련 문서 경로를 포함한다.
