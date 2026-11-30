export class Singleton {
  private static instance: Singleton | null = null;

  private count: number = 0;
  private configMode: string = "default";

  // private 키워드를 통해 외부에서 직접 생성하는 것을 차단
  private constructor() {}

  public static getInstance(): Singleton {
    if (Singleton.instance === null) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }

  public incrementCount(): void {
    this.count += 1;
  }

  public getCount(): number {
    return this.count;
  }

  public setConfigMode(mode: string): void {
    this.configMode = mode;
  }

  public getConfigMode(): string {
    return this.configMode;
  }
}