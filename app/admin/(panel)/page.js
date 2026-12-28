import { requireAccess } from '../../../lib/admin/access';
import { formatDate, getModule, moduleKeys } from '../../../lib/admin/modules';
import * as store from '../../../lib/admin/store';

export const metadata = { title: 'Overview' };

export default async function Overview() {
  await requireAccess();
  const all = await Promise.all(moduleKeys.map(async (key) => ({ mod: getModule(key), items: await store.list(getModule(key)) })));
  const content = all.filter(({ mod }) => mod.key !== 'enquiries');
  const enquiries = all.find(({ mod }) => mod.key === 'enquiries').items;
  const waiting = enquiries.filter((e) => e.status === 'new');

  return (
    <>
      <header className="adm-head"><h1>Overview</h1></header>
      <div className="adm-over">
        <section aria-labelledby="ov-content">
          <h2 id="ov-content">Site content</h2>
          <ul className="adm-ledger">
            {content.map(({ mod, items }) => {
              const live = items.filter((i) => i.status === 'published');
              const drafts = items.length - live.length;
              return (
                <li key={mod.key}>
                  <div className="adm-ledger-name">
                    <a href={`/admin/${mod.key}`}>{mod.label}</a>
                    <p>{live.length} published{drafts > 0 && `, ${drafts} in draft`}</p>
                  </div>
                  {mod.thumb ? (
                    <div className="adm-strip" aria-hidden="true">
                      {live.filter((i) => i[mod.thumb]).slice(0, 5).map((i) => <img key={i.id} src={i[mod.thumb]} alt="" loading="lazy" />)}
                    </div>
                  ) : (
                    <p className="adm-ledger-text">{live.slice(0, 3).map((i) => i[mod.title]).join(', ')}{live.length > 3 && ` and ${live.length - 3} more`}</p>
                  )}
                  <a className="adm-act" href={`/admin/${mod.key}/new`}>Add {mod.one}</a>
                </li>
              );
            })}
          </ul>
        </section>
        <section aria-labelledby="ov-enq">
          <h2 id="ov-enq">{waiting.length ? `${waiting.length} new ${waiting.length === 1 ? 'enquiry' : 'enquiries'}` : 'No new enquiries'}</h2>
          <ul className="adm-inbox">
            {waiting.slice(0, 4).map((e) => (
              <li key={e.id}>
                <a href={`/admin/enquiries/${e.id}`}>{e.name}</a>
                <p>{e.message}</p>
                <small>{formatDate(e.createdAt)}</small>
              </li>
            ))}
          </ul>
          <a className="text-link" href="/admin/enquiries">All enquiries</a>
        </section>
      </div>
    </>
  );
}
