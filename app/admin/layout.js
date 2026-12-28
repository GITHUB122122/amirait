import './admin.css';

export const metadata = {
  title: { default: 'Admin', template: '%s | Amirait admin' },
  description: null,
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false },
};

/* Access is checked in each page through requireAccess(), not here: a layout does not guard its pages. */
export default function AdminLayout({ children }) {
  return <div className="adm">{children}</div>;
}
