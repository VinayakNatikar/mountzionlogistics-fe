import { useEffect } from "react";
import { useLocation } from "react-router-dom";
// This component is used to scroll to the top of the page when navigating to a new route. It listens for changes in the pathname and scrolls to the top of the window when the pathname changes.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}
