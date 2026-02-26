// No auth required for the login page
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
