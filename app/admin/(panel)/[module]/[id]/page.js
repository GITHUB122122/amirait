import { notFound } from 'next/navigation';
import { requireAccess } from '../../../../../lib/admin/access';
import { blank, getModule } from '../../../../../lib/admin/modules';
import * as store from '../../../../../lib/admin/store';
import { findUsage } from '../../../../../lib/admin/usage';
import Editor from '../../../_ui/Editor';

export async function generateMetadata({ params }) {
  const mod = getModule((await params).module);
  return { title: mod && `Edit ${mod.one}` };
}

export default async function EditItem({ params }) {
  await requireAccess();
  const { module, id } = await params;
  const mod = getModule(module);
  if (!mod) notFound();
  let item;
  try {
    // Fields added since the item was saved start out empty.
    item = { ...blank(mod), ...(await store.get(mod, id)) };
  } catch (err) {
    if (err.status === 404) notFound();
    throw err;
  }
  const usedBy = mod.key === 'media' ? (await findUsage(store))[item.src] : undefined;
  return <Editor moduleKey={mod.key} item={item} usedBy={usedBy} />;
}
