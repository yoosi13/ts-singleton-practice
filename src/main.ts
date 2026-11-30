import { Singleton } from "./singleton";

const first = Singleton.getInstance();
const second = Singleton.getInstance();

// 1. 동일 인스턴스 참조 비교
const isSameInstance = first === second;
console.log("동일 인스턴스 여부 (first === second):", isSameInstance);

// 2. 상태 공유 확인 (first로 수정 후 second로 조회)
console.log("초기 상태 -> first count:", first.getCount(), "/ second count:", second.getCount());
console.log("초기 설정 -> first mode:", first.getConfigMode(), "/ second mode:", second.getConfigMode());

first.incrementCount();
first.incrementCount();
first.setConfigMode("production");

console.log("수정 후 -> first count:", first.getCount(), "/ second count:", second.getCount());
console.log("수정 후 -> first mode:", first.getConfigMode(), "/ second mode:", second.getConfigMode());