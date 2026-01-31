# iOS 시뮬레이터에서 앱 실행하기

## TL;DR

> **Quick Summary**: Ionic + Capacitor 앱을 iOS 시뮬레이터에서 실행하기 위한 초기 설정
> 
> **Deliverables**:
> - iOS 플랫폼 추가 (`ios/` 폴더 생성)
> - iOS 시뮬레이터에서 앱 실행
> 
> **Estimated Effort**: Quick (5-10분)
> **Parallel Execution**: NO - sequential (각 단계가 이전 단계에 의존)
> **Critical Path**: Build → Add iOS → Sync → Run

---

## Context

### Original Request
iOS 시뮬레이터에서 앱을 띄우고 싶음

### Interview Summary
**Key Discussions**:
- 프로젝트 타입: Ionic + React + Capacitor
- iOS 플랫폼: 아직 추가 안 됨 (ios 폴더 없음)
- 환경 확인 완료: Xcode CLI ✅, CocoaPods 1.15.2 ✅

**Research Findings**:
- `capacitor.config.ts`: appId='io.ionic.starter', appName='client', webDir='dist'
- 사용 가능한 시뮬레이터: iPhone 16 Pro (38AFD437-1F3A-4196-A237-93E3819D4588)
- 4개 Capacitor 플러그인 설치됨: app, haptics, keyboard, status-bar

### Metis Review
**Identified Gaps** (addressed):
- 성공 정의 명확화: "앱이 시뮬레이터에서 크래시 없이 실행됨"
- 각 단계별 검증 기준 추가
- Edge case 복구 방법 문서화

---

## Work Objectives

### Core Objective
Ionic + Capacitor 앱을 iOS 시뮬레이터에서 실행할 수 있도록 초기 설정 완료

### Concrete Deliverables
- `dist/` 폴더에 빌드된 웹 앱
- `ios/` 폴더에 iOS 네이티브 프로젝트
- iPhone 16 Pro 시뮬레이터에서 실행되는 앱

### Definition of Done
- [x] 시뮬레이터에 앱이 표시되고 크래시 없이 실행됨

### Must Have
- 웹 앱 빌드 성공
- iOS 플랫폼 추가
- 시뮬레이터에서 앱 실행

### Must NOT Have (Guardrails)
- ❌ capacitor.config.ts 수정 (appId, appName은 현재 상태로 충분)
- ❌ 의존성 업그레이드 (React 19 + Capacitor 8은 이미 최신)
- ❌ Android 플랫폼 추가
- ❌ 코드 서명 설정 (시뮬레이터에서는 불필요)
- ❌ TypeScript 경고 수정 (빌드를 막는 에러만 해결)
- ❌ 애플리케이션 코드 수정
- ❌ 추가 Capacitor 플러그인 설치
- ❌ 앱 아이콘/스플래시 스크린 커스터마이징

---

## Verification Strategy (MANDATORY)

### Test Decision
- **Infrastructure exists**: YES (vitest)
- **User wants tests**: NO - Manual verification only
- **Framework**: N/A for this setup task

### Automated Verification

각 단계별 검증은 Bash 명령어로 수행:

| Step | Verification Command | Expected Output |
|------|---------------------|-----------------|
| Build | `[ -d "dist" ] && [ -f "dist/index.html" ]` | Exit code 0 |
| Add iOS | `[ -d "ios/App" ]` | Exit code 0 |
| Sync | `[ -f "ios/App/Podfile.lock" ]` | Exit code 0 |
| Run | `xcrun simctl list devices booted \| grep iPhone` | Shows booted iPhone |

---

## Execution Strategy

### Sequential Execution (No Parallelization)

```
Step 1: npm run build
    ↓
Step 2: npx cap add ios
    ↓
Step 3: npx cap sync ios
    ↓
Step 4: npx cap run ios --target "38AFD437-1F3A-4196-A237-93E3819D4588"
```

각 단계는 이전 단계에 의존하므로 순차 실행 필수.

---

## TODOs

- [x] 1. 웹 앱 빌드

  **What to do**:
  - `npm run build` 실행하여 웹 앱을 `dist/` 폴더에 빌드
  - TypeScript 컴파일 및 Vite 번들링 수행

  **Must NOT do**:
  - 소스 코드 수정
  - 의존성 업그레이드
  - TypeScript 경고 수정 (에러만 해결)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: 단순 빌드 명령어 실행
  - **Skills**: []
    - 특별한 스킬 불필요

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Sequential (first step)
  - **Blocks**: Task 2, 3, 4
  - **Blocked By**: None

  **References**:
  - `package.json:7` - build script 정의: `"build": "tsc && vite build"`
  - `capacitor.config.ts:6` - webDir: 'dist' 설정

  **Acceptance Criteria**:

  ```bash
  # Agent runs:
  npm run build
  # Assert: Exit code 0

  # Verification:
  [ -d "dist" ] && [ -f "dist/index.html" ] && echo "✅ Build output valid"
  # Assert: Output contains "✅ Build output valid"
  ```

  **Evidence to Capture:**
  - [ ] `npm run build` 터미널 출력 (빌드 성공 메시지)
  - [ ] `ls dist/` 결과 (index.html 존재 확인)

  **Commit**: NO

---

- [x] 2. iOS 플랫폼 추가

  **What to do**:
  - `npx cap add ios` 실행하여 iOS 네이티브 프로젝트 생성
  - `ios/` 폴더에 Xcode 프로젝트가 생성됨

  **Must NOT do**:
  - Android 플랫폼 추가
  - capacitor.config.ts 수정

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: 단순 CLI 명령어 실행
  - **Skills**: []
    - 특별한 스킬 불필요

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Sequential
  - **Blocks**: Task 3, 4
  - **Blocked By**: Task 1

  **References**:
  - `capacitor.config.ts` - Capacitor 설정 파일
  - Capacitor docs: https://capacitorjs.com/docs/ios

  **Acceptance Criteria**:

  ```bash
  # Agent runs:
  npx cap add ios
  # Assert: Exit code 0

  # Verification:
  [ -d "ios/App" ] && echo "✅ iOS platform added"
  # Assert: Output contains "✅ iOS platform added"
  ```

  **Evidence to Capture:**
  - [ ] `npx cap add ios` 터미널 출력
  - [ ] `ls ios/` 결과 (App 폴더 존재 확인)

  **Commit**: NO

---

- [x] 3. iOS 프로젝트 동기화

  **What to do**:
  - `npx cap sync ios` 실행하여 웹 앱을 iOS 프로젝트에 복사
  - CocoaPods 의존성 설치 (자동으로 `pod install` 실행됨)

  **Must NOT do**:
  - Podfile 직접 수정
  - 추가 플러그인 설치

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: 단순 CLI 명령어 실행
  - **Skills**: []
    - 특별한 스킬 불필요

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Sequential
  - **Blocks**: Task 4
  - **Blocked By**: Task 2

  **References**:
  - `ios/App/Podfile` - CocoaPods 의존성 (생성 후)
  - Capacitor docs: https://capacitorjs.com/docs/cli/commands/sync

  **Acceptance Criteria**:

  ```bash
  # Agent runs:
  npx cap sync ios
  # Assert: Exit code 0

  # Verification:
  [ -f "ios/App/Podfile.lock" ] && echo "✅ iOS sync complete"
  # Assert: Output contains "✅ iOS sync complete"
  ```

  **Failure Recovery**:
  ```bash
  # IF sync fails with pod error:
  cd ios/App && pod install --repo-update
  ```

  **Evidence to Capture:**
  - [ ] `npx cap sync ios` 터미널 출력
  - [ ] `ls ios/App/Podfile.lock` 존재 확인

  **Commit**: NO

---

- [x] 4. iOS 시뮬레이터에서 앱 실행

  **What to do**:
  - `npx cap run ios` 실행하여 iPhone 16 Pro 시뮬레이터에서 앱 실행
  - 특정 시뮬레이터 타겟 지정: `38AFD437-1F3A-4196-A237-93E3819D4588`

  **Must NOT do**:
  - 실제 디바이스 배포 시도
  - 코드 서명 설정

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: CLI 명령어 실행 및 결과 확인
  - **Skills**: []
    - 특별한 스킬 불필요

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Sequential (final step)
  - **Blocks**: None
  - **Blocked By**: Task 3

  **References**:
  - Capacitor docs: https://capacitorjs.com/docs/cli/commands/run
  - Simulator UUID: `38AFD437-1F3A-4196-A237-93E3819D4588` (iPhone 16 Pro)

  **Acceptance Criteria**:

  ```bash
  # Agent runs:
  npx cap run ios --target "38AFD437-1F3A-4196-A237-93E3819D4588"
  # Assert: Simulator launches and app displays

  # Verification (after run command):
  xcrun simctl list devices booted | grep -q "iPhone" && echo "✅ Simulator running"
  # Assert: Output contains "✅ Simulator running"
  ```

  **Failure Recovery**:
  ```bash
  # IF cap run fails:
  # Option 1: Open in Xcode and run manually
  npx cap open ios
  # Then use Xcode's Run button

  # Option 2: Restart simulator service
  xcrun simctl shutdown all
  npx cap run ios --target "38AFD437-1F3A-4196-A237-93E3819D4588"
  ```

  **Evidence to Capture:**
  - [ ] `npx cap run ios` 터미널 출력
  - [ ] 시뮬레이터에서 앱이 실행되는 화면 (선택적)

  **Commit**: YES (all setup complete)
  - Message: `chore(ios): add iOS platform and initial setup`
  - Files: `ios/` (entire folder)
  - Pre-commit: None (no tests for setup)

---

## Commit Strategy

| After Task | Message | Files | Verification |
|------------|---------|-------|--------------|
| 4 | `chore(ios): add iOS platform and initial setup` | `ios/` | App runs on simulator |

---

## Success Criteria

### Verification Commands
```bash
# Final verification
xcrun simctl list devices booted | grep iPhone
# Expected: Shows "iPhone 16 Pro" as booted

# App is running (no crash)
# Visual: Simulator displays the app's home screen
```

### Final Checklist
- [x] `dist/` 폴더에 빌드된 웹 앱 존재
- [x] `ios/` 폴더에 Xcode 프로젝트 존재
- [x] iPhone 16 Pro 시뮬레이터에서 앱 실행됨
- [x] 앱 크래시 없음
