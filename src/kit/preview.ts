import { createContext, useContext } from "react";
// Internal to the reference site. Product consumers always use the normal behavior.
export const InlineExample = createContext(false);
export const useInlineExample = () => useContext(InlineExample);
