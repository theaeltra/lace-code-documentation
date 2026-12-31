import { Google_Sans_Flex, JetBrains_Mono } from "next/font/google";

const codeFont = JetBrains_Mono({ variable: "--font-code", subsets: ["latin"] });
const textFont = Google_Sans_Flex({ variable: "--font-text", subsets: ["latin"], axes: ["ROND"] });

export const fontVariables = `${codeFont.variable} ${textFont.variable}`;
