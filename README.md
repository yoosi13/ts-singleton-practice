# Singleton 패턴 구현 및 인스턴스 공유 확인

## 1. 선택 언어 및 실행 환경
- **언어**: TypeScript
- **실행 환경**:
  - Node.js `v24.21.0`
  - TypeScript `v7.0.2`
  - 실행 도구: `tsx`

## 2. 실행 방법
저장소를 클론한 뒤 의존성을 설치하고 실행 스크립트를 실행합니다.

```bash
npm install
npx tsx src/main.ts
```

## 3. 실행 결과

```text
동일 인스턴스 여부 (first === second): true
초기 상태 -> first count: 0 / second count: 0
초기 설정 -> first mode: default / second mode: default
수정 후 -> first count: 2 / second count: 2
수정 후 -> first mode: production / second mode: production

```

## 4. Singleton 동작 원리 및 공유 근거 설명

```text
이 코드의 유일한 인스턴스는 `Singleton` 클래스 내부의 `static`으로 선언된 `Singleton.instance`에 보관되어 있습니다. `getInstance()` 메서드가 처음 호출될 때 `instance`가 `null`인지 확인하여 `new Singleton()`으로 초기 객체가 생성되며, 이후 들어오는 요청들은 `instance`가 `null`이 아니므로 새 객체를 생성하지 않고 기존의 `Singleton.instance`를 그대로 반환하여 하나의 객체를 유지합니다. 실행 결과를 보면 두 변수 `first`와 `second`의 참조 비교(`first === second`)가 `true`로 출력되는 것을 볼 수 있으며, first를 통해 변경한 값들이 second에서도 동일하게 조회되는 것을 보아 두 변수가 하나의 인스턴스를 공유하고 있음을 알 수 있습니다.

```