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

유일한 인스턴스는 `Singleton` 클래스 내부의 정적(`static`) 필드인 `Singleton.instance`에 보관합니다. `getInstance()` 메서드가 처음 호출될 때만 `instance`가 `null`인지 확인하여 `new Singleton()`으로 객체를 한 번 생성하고, 이후 다시 요청이 들어오면 `null`이 아니므로 새 객체를 만들지 않고 기존에 저장된 `Singleton.instance`를 그대로 반환합니다. 또한 생성자를 `private`으로 제한하여 클래스 외부에서 `new` 키워드로 임의의 인스턴스를 생성하는 것을 막았습니다. 실행 결과에서 두 변수 `first`와 `second`의 참조 비교(`first === second`)가 `true`로 출력되고, `first`를 통해 변경한 `count`와 `configMode` 값이 `second`에서도 동일하게 조회되는 것을 통해 두 변수가 하나의 인스턴스를 공유함을 확인할 수 있습니다.

```

---

### 작성 팁
* **버전 표기**: 본인의 터미널에서 `node -v`, `npx tsc -v`를 실행해 나온 실제 숫자(예: `v22.14.0`, `Version 5.8.2`)를 적어주세요.
* **설명 문장**: 4번 항목은 현재 4문장으로 구성되어 있어 "3~5문장" 조건에 딱 맞습니다. 본인 말투에 맞게 조사나 어휘만 살짝 다듬어 올리시면 더 자연스럽습니다.

```