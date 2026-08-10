declare module "bun:test" {
  export const describe: (name: string, callback: () => void) => void;
  export const expect: (actual: unknown) => {
    toBeGreaterThan(expected: number): void;
    toBeObject(): void;
  };
  export const test: (name: string, callback: () => void | Promise<void>) => void;
}

interface ImportMeta {
  readonly dir: string;
}
