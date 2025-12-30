import { useEffect } from "react";
import { useMatches, useRouterState } from "@tanstack/react-router";
import { useHeaderStore } from "src/stores";

/**
 * Hook to automatically set page title based on route
 * Gets title from route staticData.title
 * 
 * The hook runs automatically when the route changes (pathname changes).
 * You should call this hook at the top level of your component, not inside useEffect.
 * 
 * @param options - Optional configuration
 * @param options.fallbackTitle - Custom fallback title if route staticData.title is not found
 * 
 * @example
 * // In your component:
 * function MyPage() {
 *   useRouteTitle(); // Call at top level - runs on mount and when route changes
 *   // ... rest of component
 * }
 */
export const useRouteTitle = (options?: { fallbackTitle?: string }) => {
  const router = useRouterState();
  const matches = useMatches();
  const { setTitle } = useHeaderStore();

  // Extract route match and title outside effect to track changes
  const routeMatch = matches.at(-1);
  const staticData = routeMatch?.staticData as { title?: string } | undefined;
  const routeTitle = staticData?.title;
  const routeId = routeMatch?.routeId;

  useEffect(() => {
    if (routeTitle) {
      setTitle(routeTitle);
    } else if (options?.fallbackTitle) {
      setTitle(options.fallbackTitle);
    }
    // Track both pathname and routeId to catch route changes even if pathname is similar
  }, [router.location.pathname, routeId, routeTitle, setTitle, options?.fallbackTitle]);
};

