/// <reference types="vite/client" />

import 'react';

declare module 'react' {
  // Permite variáveis CSS no style, ex.: style={{ '--i': 2 }}
  interface CSSProperties {
    [variavel: `--${string}`]: string | number | undefined;
  }

  // "inert" ainda não está nos tipos do React 18
  interface HTMLAttributes<T> {
    inert?: '' | undefined;
  }
}
