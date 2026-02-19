export class BaseObject {
  subKind: string | null;

  constructor(m?: Record<string, any>) {
    this.subKind = null;
    if (m !== undefined) {
      this.fromJson(m);
    }
  }

  fromJson(m: Record<string, any>): void {
    // overridden by generated classes
  }

  toJson(): Record<string, any> {
    return {};
  }
}
