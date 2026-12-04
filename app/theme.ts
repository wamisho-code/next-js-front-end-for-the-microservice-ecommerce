"usse client"
import { createTheme, MantineColorsTuple } from "@mantine/core";

// 10 shades each: index 0 is lightest, 9 is darkest
const brand: MantineColorsTuple = [
  "#eef2ff", "#e0e7ff", "#c7d2fe", "#a5b4fc", "#818cf8",
  "#6366f1", "#4f46e5", "#4338ca", "#3730a3", "#312e81",
];

const accent: MantineColorsTuple = [
  "#ecfeff", "#cffafe", "#a5f3fc", "#67e8f9", "#22d3ee",
  "#06b6d4", "#0891b2", "#0e7490", "#155e75", "#164e63",
];

export const theme = createTheme({
  colors: { brand, accent },
  primaryColor: "brand",
  primaryShade: { light: 6, dark: 7 },
  defaultGradient: { from: "brand.6", to: "accent.5", deg: 45 },
  defaultRadius: "md",
});