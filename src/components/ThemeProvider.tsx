"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "@/theme/system";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <ChakraProvider value={system}>{children}</ChakraProvider>
    </NextThemesProvider>
  );
}
