// Lets TypeScript accept side-effect CSS imports (`import "./globals.css"`).
// TypeScript 6 checks these by default and Next 14 only declares *.module.css.
declare module "*.css";
