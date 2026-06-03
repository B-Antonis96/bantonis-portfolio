////////////////////////////
//// CSS MODULE TYPES ///
////////////////////////////

// Type CSS module imports: Allows typed class maps for CSS module imports.
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

// Type CSS side-effect imports: Allows global CSS imports without exported values.
declare module '*.css';
