# BottomNav 조건부 표시 구현

## TL;DR

> **Quick Summary**: 특정 페이지에서 BottomNav를 숨기는 기능 구현
> 
> **Deliverables**:
> - App.tsx에서 BottomNav 조건부 렌더링
> - 숨길 경로를 배열로 관리
> 
> **Estimated Effort**: Quick (5분)
> **Parallel Execution**: NO - sequential

---

## Context

### Original Request
BottomNav를 App.tsx에서 호출해서 특정 페이지를 제외하고 보여주고 싶음

### Current State
- `src/components/BottomNav.tsx`: 빈 컴포넌트 존재
- `src/App.tsx`: IonReactRouter 사용 중, BottomNav 미연결

---

## Work Objectives

### Core Objective
특정 경로에서 BottomNav를 숨기고, 나머지 페이지에서는 표시

### Concrete Deliverables
- App.tsx에 BottomNav import 및 조건부 렌더링

### Definition of Done
- [ ] BottomNav가 지정된 경로 외의 페이지에서 표시됨

---

## TODOs

- [x] 1. App.tsx 수정 - BottomNav 조건부 렌더링

  **What to do**:
  - BottomNav import 추가
  - useLocation을 사용한 AppContent 래퍼 컴포넌트 생성
  - 숨길 경로 배열 정의 (HIDDEN_NAV_PATHS)
  - 현재 경로가 숨길 경로에 포함되지 않으면 BottomNav 표시

  **Must NOT do**:
  - 기존 라우팅 구조 변경
  - BottomNav 컴포넌트 내용 수정

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **References**:
  - `src/App.tsx` - 현재 App 컴포넌트 구조
  - `src/components/BottomNav.tsx` - BottomNav 컴포넌트

  **Implementation Guide**:
  
  ```tsx
  // App.tsx 수정 내용
  
  // 1. import 추가
  import { useLocation } from 'react-router-dom';
  import BottomNav from './components/BottomNav';
  
  // 2. 숨길 경로 배열 (필요에 따라 수정)
  const HIDDEN_NAV_PATHS = ['/login', '/signup', '/onboarding'];
  
  // 3. AppContent 래퍼 컴포넌트 (useLocation은 Router 내부에서만 사용 가능)
  const AppContent: React.FC = () => {
    const location = useLocation();
    const showBottomNav = !HIDDEN_NAV_PATHS.some(path => 
      location.pathname.startsWith(path)
    );
    
    return (
      <>
        <IonRouterOutlet>
          <Route exact path="/home">
            <Home />
          </Route>
          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </IonRouterOutlet>
        {showBottomNav && <BottomNav />}
      </>
    );
  };
  
  // 4. App 컴포넌트 수정
  const App: React.FC = () => (
    <IonApp>
      <IonReactRouter>
        <AppContent />
      </IonReactRouter>
    </IonApp>
  );
  ```

  **Acceptance Criteria**:
  
  ```bash
  # TypeScript 컴파일 확인
  npx tsc --noEmit
  # Assert: Exit code 0
  
  # 빌드 확인
  npm run build
  # Assert: Exit code 0
  ```

  **Commit**: YES
  - Message: `feat(nav): add conditional BottomNav display`
  - Files: `src/App.tsx`

---

## Success Criteria

### Verification
- [ ] HIDDEN_NAV_PATHS에 있는 경로에서 BottomNav 숨겨짐
- [ ] 다른 경로에서 BottomNav 표시됨
- [ ] TypeScript 에러 없음
