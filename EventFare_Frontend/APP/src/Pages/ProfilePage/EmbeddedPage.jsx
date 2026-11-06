const RESET = [
  "[&>*]:!h-auto [&>*]:!min-h-0 [&>*]:!overflow-visible [&>*]:!bg-transparent",
  "[&_[class*='min-h-screen']]:!min-h-0 [&_[class*='min-h-screen']]:!bg-transparent",
  "[&_[class*='h-screen']]:!h-auto",
  "[&_[class*='100vh']]:!h-auto [&_[class*='100vh']]:!min-h-0",
].join(" ");

export default function EmbeddedPage({ children, className = "" }) {
  return <div className={`${RESET} ${className}`}>{children}</div>;
}