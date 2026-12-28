import { notFound } from 'next/navigation';
import { requireAccess } from '../../../../../lib/admin/access';
import { blank, getModule } from '../../../../../lib/admin/modules';
import Editor from '../../../_ui/Editor';

export async function generateMetadata({ params }) {
  const mod = getModule((await params).module);
  return { title: mod && `New ${mod.one}` };
}

export default async function NewItem({ params }) {
  await requireAccess();
  const mod = getModule((await params).module);
  if (!mod) notFound();
  return <Editor moduleKey={mod.key} item={blank(mod)} />;
}
