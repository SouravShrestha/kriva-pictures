import { createSystem, defaultConfig } from "@chakra-ui/react";

// Drop Chakra's global CSS reset so it doesn't fight with the existing
// Tailwind base styles already applied across the app.
const { globalCss: _globalCss, ...restConfig } = defaultConfig;

export const system = createSystem(restConfig);
