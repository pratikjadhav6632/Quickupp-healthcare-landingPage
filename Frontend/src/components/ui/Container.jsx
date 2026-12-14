/**
 * Reusable layout container enforcing the Quickupp Softech max-width and horizontal rhythm.
 */
export function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
