import React, { useCallback, useEffect, useState } from 'react';
import {
  normalizeRoutePath,
  RouterContext,
  type RoutePath,
  ROUTES_META,
  useRouter,
} from './routes';

export const RouterProvider: React.FC<{
  initialPath?: RoutePath;
  children: React.ReactNode;
}> = ({ initialPath = '/', children }) => {
  const [path, setPath] = useState<RoutePath>(() => {
    if (typeof window !== 'undefined') {
      return normalizeRoutePath(window.location.pathname);
    }
    return initialPath;
  });

  useEffect(() => {
    const meta = ROUTES_META[path] || ROUTES_META['/'];
    document.title = meta.title;
  }, [path]);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: RoutePath) => {
    const target = normalizeRoutePath(to);
    if (typeof window !== 'undefined') {
      if (normalizeRoutePath(window.location.pathname) !== target) {
        window.history.pushState({}, '', target);
      }
      setPath(target);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
};

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: RoutePath;
}

export const Link: React.FC<LinkProps> = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
