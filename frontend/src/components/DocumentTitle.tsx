import { useEffect } from "react";
import { APP_NAME } from "../constants";

export function DocumentTitle() {
  useEffect(() => {
    document.title = APP_NAME;
  }, []);
  return null;
}
