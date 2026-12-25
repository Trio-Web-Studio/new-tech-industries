import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { type RoutePath } from './lib/routes.ts';

export function render(initialPath: RoutePath = '/'): string {
  return renderToString(
    <StrictMode>
      <App initialPath={initialPath} />
    </StrictMode>,
  );
}
