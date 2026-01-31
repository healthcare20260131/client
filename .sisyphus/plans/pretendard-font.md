# Pretendard Font 적용

## TL;DR

> **Quick Summary**: Pretendard Variable Font를 프로젝트에 로컬 파일로 적용하고, Ionic 컴포넌트를 포함한 전체 앱에 일관된 타이포그래피 적용
> 
> **Deliverables**:
> - `src/assets/fonts/PretendardVariable.woff2` 폰트 파일
> - `src/index.css`에 @font-face 및 글로벌 font-family 선언
> - Ionic 컴포넌트 폰트 오버라이드 (`--ion-font-family`)
> 
> **Estimated Effort**: Quick
> **Parallel Execution**: NO - sequential (의존성 있음)
> **Critical Path**: Task 1 (파일 복사) → Task 2 (CSS 적용)

---

## Context

### Original Request
Downloads 폴더에 있는 Pretendard 폰트를 이 프로젝트에 적용하고 싶음

### Interview Summary
**Key Discussions**:
- 적용 방식: 로컬 파일 (CDN 아님)
- 폰트 타입: Variable Font (하나의 파일로 모든 weight 지원)
- Weight 범위: 필수 weight (400, 500, 700) 중심, Variable Font라 전체 지원됨

**Research Findings**:
- 프로젝트: Ionic + React + Vite + Tailwind CSS v4 + Capacitor
- 현재 font-family 설정 없음, Typography utilities만 정의됨
- 폰트 파일 위치: `/Users/eomyuhyeon/Downloads/Pretendard-1.3.9.zip` → `web/variable/woff2/PretendardVariable.woff2`

### Metis Review
**Identified Gaps** (addressed):
- Ionic 컴포넌트 폰트 불일치 → `--ion-font-family` 오버라이드 추가
- 폰트 로딩 실패 대응 → `font-display: swap` 적용
- fallback font stack → system native 폰트 스택 적용

---

## Work Objectives

### Core Objective
Pretendard Variable Font를 로컬 파일로 프로젝트에 추가하고, 앱 전체(Ionic 컴포넌트 포함)에 일관되게 적용

### Concrete Deliverables
- `src/assets/fonts/PretendardVariable.woff2` 폰트 파일
- `src/index.css`에 @font-face 선언 및 글로벌 font-family 적용

### Definition of Done
- [ ] 폰트 파일이 `src/assets/fonts/`에 존재
- [ ] `bun run dev` 실행 후 브라우저에서 Pretendard 폰트 렌더링 확인
- [ ] Ionic 컴포넌트 (버튼, 모달 등)도 Pretendard 적용

### Must Have
- Variable Font 단일 파일 사용 (.woff2)
- `font-display: swap` 적용 (로딩 실패 대비)
- Ionic CSS 변수 오버라이드 (`--ion-font-family`)
- System native fallback font stack

### Must NOT Have (Guardrails)
- 다중 @font-face 규칙 (weight별 분리 금지 - Variable Font가 처리)
- 추가 폰트 포맷 (.ttf, .otf 등) - woff2만 사용
- 기존 typography utilities (body-01, title-01 등) 수정 금지
- CDN import 금지
- Google Fonts 또는 외부 리소스 사용 금지

---

## Verification Strategy (MANDATORY)

### Test Decision
- **Infrastructure exists**: YES (vitest 설정됨)
- **User wants tests**: Manual-only (폰트 적용은 시각적 확인)
- **Framework**: 수동 검증 + 자동화 CLI 검증

### Automated Verification (Agent-Executable)

모든 검증은 에이전트가 직접 실행 가능한 명령어로 수행:

| Type | Verification |
|------|--------------|
| 파일 존재 | `ls src/assets/fonts/PretendardVariable.woff2` |
| CSS 선언 | `grep -q "@font-face" src/index.css` |
| font-family 적용 | `grep -q "font-family.*Pretendard" src/index.css` |
| Ionic 오버라이드 | `grep -q "\-\-ion-font-family" src/index.css` |
| 시각적 검증 | Playwright로 computed style 확인 |

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Sequential):
└── Task 1: 폰트 파일 추출 및 복사

Wave 2 (After Wave 1):
└── Task 2: CSS 설정 적용 (depends: 1)

Critical Path: Task 1 → Task 2
```

### Dependency Matrix

| Task | Depends On | Blocks | Can Parallelize With |
|------|------------|--------|---------------------|
| 1 | None | 2 | None |
| 2 | 1 | None | None (final) |

### Agent Dispatch Summary

| Wave | Tasks | Recommended Agents |
|------|-------|-------------------|
| 1 | 1 | delegate_task(category="quick", load_skills=[], ...) |
| 2 | 2 | delegate_task(category="quick", load_skills=["playwright"], ...) |

---

## TODOs

- [ ] 1. Pretendard 폰트 파일 추출 및 프로젝트에 복사

  **What to do**:
  - `/Users/eomyuhyeon/Downloads/Pretendard-1.3.9.zip` 압축 해제
  - `web/variable/woff2/PretendardVariable.woff2` 파일 찾기
  - `src/assets/fonts/` 디렉토리 생성
  - 폰트 파일을 해당 디렉토리로 복사

  **Must NOT do**:
  - 다른 폰트 파일 (.ttf, .otf, static 폰트 등) 복사 금지
  - public/ 폴더에 복사 금지 (Vite가 src/assets/ 번들링 처리)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: 단순 파일 조작 (압축 해제 + 복사), 10분 미만 작업
  - **Skills**: `[]`
    - 특별한 스킬 불필요, 기본 bash 명령어로 충분
  - **Skills Evaluated but Omitted**:
    - `playwright`: 파일 조작에 불필요
    - `frontend-ui-ux`: 디자인 작업 아님

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 1 (단독)
  - **Blocks**: Task 2
  - **Blocked By**: None (첫 번째 작업)

  **References**:
  
  **Source Files**:
  - `/Users/eomyuhyeon/Downloads/Pretendard-1.3.9.zip` - 소스 폰트 압축 파일
  - ZIP 내부 경로: `web/variable/woff2/PretendardVariable.woff2` - Variable Font woff2 파일 (약 2MB)

  **Target Location**:
  - `src/assets/fonts/PretendardVariable.woff2` - 최종 복사 위치

  **WHY This Approach**:
  - `src/assets/` 사용: Vite가 자동으로 번들링하고 해시 처리
  - `public/` 미사용: 캐시 버스팅 및 번들 최적화 혜택 없음
  - Variable Font 단일 파일: 모든 weight를 하나의 파일로 처리

  **Acceptance Criteria**:

  **Automated Verification (Bash)**:
  ```bash
  # Agent runs:
  ls -la src/assets/fonts/PretendardVariable.woff2
  # Assert: File exists, size ~2MB (2057688 bytes)
  
  file src/assets/fonts/PretendardVariable.woff2
  # Assert: Output contains "Web Open Font Format" or similar
  ```

  **Evidence to Capture**:
  - [ ] `ls -la` 출력 (파일 크기 확인)
  - [ ] `file` 명령 출력 (파일 타입 확인)

  **Commit**: YES
  - Message: `feat(font): add Pretendard Variable Font`
  - Files: `src/assets/fonts/PretendardVariable.woff2`
  - Pre-commit: `ls src/assets/fonts/PretendardVariable.woff2`

---

- [ ] 2. CSS에 @font-face 선언 및 글로벌 font-family 적용

  **What to do**:
  - `src/index.css` 파일 상단에 @font-face 선언 추가
  - `font-display: swap` 포함 (로딩 지연 시 fallback 표시)
  - `html, :root` 셀렉터에 font-family 적용
  - `--ion-font-family` CSS 변수 설정 (Ionic 컴포넌트용)

  **구체적 CSS 코드**:
  ```css
  @font-face {
    font-family: 'Pretendard Variable';
    font-weight: 45 920;
    font-style: normal;
    font-display: swap;
    src: url('./assets/fonts/PretendardVariable.woff2') format('woff2-variations');
  }

  :root {
    --ion-font-family: 'Pretendard Variable', -apple-system, BlinkMacSystemFont, 'Noto Sans KR', sans-serif;
  }

  html, body {
    font-family: 'Pretendard Variable', -apple-system, BlinkMacSystemFont, 'Noto Sans KR', sans-serif;
  }
  ```

  **Must NOT do**:
  - 기존 `@import "tailwindcss"` 라인 삭제/이동 금지
  - 기존 `@theme { }` 블록 수정 금지
  - 기존 `@utility` 블록들 수정 금지
  - 다중 @font-face 규칙 생성 금지 (weight별 분리 X)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: 단일 파일 편집, 명확한 코드 패턴
  - **Skills**: `["playwright"]`
    - `playwright`: 시각적 검증 (computed font-family 확인)
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: CSS 편집이지만 디자인 결정 불필요
    - `git-master`: 간단한 커밋이므로 기본 git으로 충분

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 2 (Task 1 완료 후)
  - **Blocks**: None (최종 작업)
  - **Blocked By**: Task 1 (폰트 파일이 있어야 URL 참조 가능)

  **References**:

  **Pattern References** (기존 코드 패턴):
  - `src/index.css:1` - `@import "tailwindcss"` 위치 (이 위에 @font-face 추가)
  - `src/index.css:3-22` - `@theme { }` 블록 (수정하지 말 것)
  - `src/index.css:80-82` - 기존 `body { }` 스타일 (font-family 추가할 위치)

  **External References** (Pretendard 공식):
  - Pretendard GitHub: Variable Font의 font-weight 범위는 45-920
  - woff2-variations format: Variable Font용 최신 포맷

  **WHY This Approach**:
  - `@font-face` 상단 배치: CSS 파싱 순서상 폰트 선언이 먼저 필요
  - `font-display: swap`: FOIT (Flash of Invisible Text) 방지
  - `--ion-font-family`: Ionic 컴포넌트가 이 CSS 변수 참조
  - System fallback: 폰트 로드 실패 시 native 폰트로 graceful degradation

  **Acceptance Criteria**:

  **Automated Verification (Bash)**:
  ```bash
  # Agent runs:
  grep -q "@font-face" src/index.css && echo "PASS: @font-face found"
  # Assert: "PASS" 출력

  grep -q "Pretendard Variable" src/index.css && echo "PASS: font-family found"
  # Assert: "PASS" 출력

  grep -q "\-\-ion-font-family" src/index.css && echo "PASS: Ionic override found"
  # Assert: "PASS" 출력

  grep -q "font-display: swap" src/index.css && echo "PASS: font-display found"
  # Assert: "PASS" 출력
  ```

  **Automated Verification (Playwright)** - 시각적 확인:
  ```
  # Agent executes via playwright skill:
  1. Run: bun run dev (start dev server)
  2. Navigate to: http://localhost:5173
  3. Execute JS: window.getComputedStyle(document.body).fontFamily
  4. Assert: Result contains "Pretendard Variable"
  5. Screenshot: .sisyphus/evidence/task-2-font-applied.png
  6. Stop dev server
  ```

  **Evidence to Capture**:
  - [ ] grep 명령 출력 4개 (모두 "PASS")
  - [ ] Playwright computed fontFamily 결과
  - [ ] 스크린샷 파일

  **Commit**: YES
  - Message: `feat(font): apply Pretendard Variable globally with Ionic support`
  - Files: `src/index.css`
  - Pre-commit: `grep -q "@font-face" src/index.css`

---

## Commit Strategy

| After Task | Message | Files | Verification |
|------------|---------|-------|--------------|
| 1 | `feat(font): add Pretendard Variable Font` | `src/assets/fonts/PretendardVariable.woff2` | `ls src/assets/fonts/*.woff2` |
| 2 | `feat(font): apply Pretendard Variable globally with Ionic support` | `src/index.css` | `grep "@font-face" src/index.css` |

---

## Success Criteria

### Verification Commands
```bash
# 파일 존재 확인
ls src/assets/fonts/PretendardVariable.woff2
# Expected: 파일 출력 (약 2MB)

# CSS 선언 확인
grep -c "@font-face\|Pretendard Variable\|--ion-font-family" src/index.css
# Expected: 3 이상
```

### Final Checklist
- [ ] `PretendardVariable.woff2` 파일이 `src/assets/fonts/`에 존재
- [ ] `@font-face` 선언이 `src/index.css`에 존재
- [ ] `font-display: swap` 포함
- [ ] `--ion-font-family` CSS 변수 설정됨
- [ ] `html, body`에 font-family 적용됨
- [ ] 브라우저에서 Pretendard 폰트 렌더링 확인
- [ ] Ionic 컴포넌트도 동일 폰트 사용
