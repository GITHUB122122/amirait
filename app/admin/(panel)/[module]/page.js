import { notFound } from 'next/navigation';
import { requireAccess } from '../../../../lib/admin/access';
import { getModule } from '../../../../lib/admin/modules';
import * as store from '../../../../lib/admin/store';
import { findUsage } from '../../../../lib/admin/usage';
import List from '../../_ui/List';

export async function generateMetadata({ params }) {
  return { title: getModule((await params).module)?.label };
}

export default async function ModulePage({ params }) {
  await requireAccess();
  const mod = getModule((await params).module);
  if (!mod) notFound();
  const items = await store.list(mod);
  const usage = mod.key === 'media' ? await findUsage(store) : {};
  return (
    <>
      <header className="adm-head">
        <div>
          <h1>{mod.label}</h1>
          <p>{mod.intro}</p>
        </div>
        <a className="btn btn-ink" href={`/admin/${mod.key}/new`}>{mod.key === 'enquiries' ? 'Log enquiry' : `Add ${mod.one}`}</a>
      </header>
      <List moduleKey={mod.key} initial={items} usage={usage} />
    </>
  );
}
