import { getModule, moduleKeys } from '../../../lib/admin/modules';
import { list } from '../../../lib/admin/store';
import { getSession } from '../../../lib/auth/session';
import Nav from '../_ui/Nav';

export default async function PanelLayout({ children }) {
  if (!(await getSession())) return children; // each page redirects to sign in
  const waiting = (await list(getModule('enquiries'))).filter((e) => e.status === 'new').length;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="adm-shell">
        <Nav items={moduleKeys.map((key) => ({ key, label: getModule(key).label, count: key === 'enquiries' ? waiting : 0 }))} />
        <main id="main" className="adm-main">{children}</main>
      </div>
    </>
  );
}
