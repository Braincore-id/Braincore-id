// Attributes the original markup uses that are missing from Astro's HTML types.
declare namespace astroHTML.JSX {
  interface FormHTMLAttributes {
    netlify?: boolean;
  }
  interface HTMLAttributes {
    align?: string;
  }
}
