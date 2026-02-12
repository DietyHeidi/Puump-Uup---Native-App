/**
 * Typography constants following iOS Human Interface Guidelines
 * and Android Material Design standards
 */

export const Typography = {
  // iOS-style text styles (also works well on Android)
  largeTitle: "text-large-title", // 34px - Main screen titles
  title1: "text-title1", // 28px - Section titles
  title2: "text-title2", // 22px - Card titles, important headings
  title3: "text-title3", // 20px - Subsection titles
  headline: "text-headline", // 17px - Emphasized body text
  body: "text-body", // 17px - Primary body text (iOS standard)
  callout: "text-callout", // 16px - Secondary body text (Android standard)
  subhead: "text-subhead", // 15px - Secondary information
  footnote: "text-footnote", // 13px - Fine print, timestamps
  caption: "text-caption", // 12px - Image captions, labels
} as const;

export const FontWeight = {
  regular: "font-normal", // 400
  medium: "font-medium", // 500
  semibold: "font-semibold", // 600
  bold: "font-bold", // 700
} as const;

// Semantic text styles for common UI elements
export const TextStyles = {
  // Navigation and headers
  navigationTitle: `${Typography.headline} ${FontWeight.semibold}`,
  sectionHeader: `${Typography.title2} ${FontWeight.bold}`,
  cardTitle: `${Typography.title3} ${FontWeight.semibold}`,

  // Body content
  primaryText: `${Typography.body} ${FontWeight.regular}`,
  secondaryText: `${Typography.callout} ${FontWeight.regular}`,
  tertiaryText: `${Typography.subhead} ${FontWeight.regular}`,

  // Interactive elements
  buttonText: `${Typography.headline} ${FontWeight.semibold}`,
  linkText: `${Typography.body} ${FontWeight.medium}`,
  tabText: `${Typography.footnote} ${FontWeight.medium}`,

  // Data and metrics
  metricValue: `${Typography.title1} ${FontWeight.bold}`,
  metricLabel: `${Typography.caption} ${FontWeight.medium}`,

  // Form elements
  inputText: `${Typography.body} ${FontWeight.regular}`,
  inputLabel: `${Typography.subhead} ${FontWeight.medium}`,
  helperText: `${Typography.footnote} ${FontWeight.regular}`,
} as const;

export type TypographyKey = keyof typeof Typography;
export type FontWeightKey = keyof typeof FontWeight;
export type TextStyleKey = keyof typeof TextStyles;
