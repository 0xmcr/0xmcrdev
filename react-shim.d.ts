declare module "react" {
  export type ReactNode = any;
  export type FC<P = {}> = (props: P) => any;
  export const Fragment: unique symbol;
  const React: any;
  export default React;
}

declare module "react/jsx-runtime" {
  export const Fragment: unique symbol;
  export function jsx(type: any, props: any, key?: any): any;
  export function jsxs(type: any, props: any, key?: any): any;
}

declare namespace JSX {
  type Element = any;
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
