'use client';

import { useEffect, useRef, useState } from 'react';
import { formatDate, getModule, isContent, slugify } from '../../../lib/admin/modules';
import { call } from './client';
import { DeleteDialog } from './Dialogs';
import Field from './Fields';
import Preview from './Preview';

export default function Editor({ moduleKey, item, usedBy }) {
  const mod = getModule(moduleKey);
  const content = isContent(mod);
  const [data, setData] = useState(item);
  const [saved, setSaved] = useState(item);
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState(null);
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const formRef = useRef(null);
  const leaving = useRef(false);
  const dirty = JSON.stringify(data) !== JSON.stringify(saved);
  const live = saved.status === 'published';

  // Say what happened after a new item redirects here.
  useEffect(() => {
    const done = new URLSearchParams(window.location.search).get('saved');
    if (!done) return;
    setNote({ text: done === 'published' ? 'Published.' : content ? 'Draft saved.' : 'Saved.' });
    window.history.replaceState(null, '', window.location.pathname);
  }, [content]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => { if (!leaving.current) e.preventDefault(); };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  function set(patch) {
    setData((d) => {
      const next = { ...d, ...patch };
      // A new item's page address follows its name until someone edits the address.
      const slug = mod.fields.find((f) => f.type === 'slug');
      if (slug && !saved.id && slug.from in patch && d.slug === slugify(d[slug.from])) next.slug = slugify(next[slug.from]);
      return next;
    });
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !(k in patch))));
    setNote(null);
  }

  async function save(status) {
    setBusy(true);
    setNote(null);
    try {
      const body = { ...data, status };
      const res = saved.id ? await call('PATCH', `${mod.key}/${saved.id}`, body) : await call('POST', mod.key, body);
      if (!saved.id) {
        leaving.current = true;
        window.location.replace(`/admin/${mod.key}/${res.item.id}?saved=${status}`);
        return;
      }
      const text = !content || status === saved.status ? 'Changes saved.' : status === 'published' ? 'Published.' : 'Moved to drafts.';
      setData(res.item);
      setSaved(res.item);
      setErrors({});
      setNote({ text });
    } catch (err) {
      setErrors(err.errors || {});
      setNote({ error: true, text: err.message });
      const first = mod.fields.find((f) => err.errors?.[f.name]);
      if (first) formRef.current.querySelector(`#f-${first.name}`)?.focus();
    }
    setBusy(false);
  }

  async function remove() {
    await call('DELETE', `${mod.key}/${saved.id}`);
    leaving.current = true;
    window.location.replace(`/admin/${mod.key}`);
  }

  return (
    <>
      <header className="adm-head">
        <div>
          <a className="text-link" href={`/admin/${mod.key}`}>{mod.label}</a>
          <h1>{saved.id ? saved[mod.title] || 'Untitled' : mod.key === 'enquiries' ? 'Log enquiry' : `New ${mod.one}`}</h1>
        </div>
        <a className="adm-act adm-jump" href="#proof">See preview</a>
      </header>
      <div className="adm-edit">
        <form ref={formRef} className="adm-form" noValidate onSubmit={(e) => { e.preventDefault(); if (!busy) save(data.status); }}>
          {!content && (
            <div className="adm-field">
              <label htmlFor="f-status">Status</label>
              <select id="f-status" value={data.status} onChange={(e) => set({ status: e.target.value })}>
                {mod.states.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          )}
          {mod.fields.map((f) => <Field key={f.name} field={f} data={data} error={errors[f.name]} set={set} />)}

          <div className="adm-save">
            <div className="adm-save-state">
              <span className="adm-dot" data-state={saved.status}>{saved.id ? mod.states.find((s) => s.id === saved.status).label : 'Not saved yet'}</span>
              <p className={note?.error ? 'is-error' : undefined} role="status">
                {note?.text || (dirty ? 'You have unsaved changes.' : saved.updatedAt ? `Edited ${formatDate(saved.updatedAt)}` : '')}
              </p>
            </div>
            <div className="adm-save-acts">
              {saved.id && <button type="button" className="adm-act is-delete" onClick={() => setDeleting(true)}>Delete</button>}
              {content && live && <button type="button" className="btn btn-line" disabled={busy} onClick={() => save('draft')}>Unpublish</button>}
              <button type="submit" className={`btn ${content && !live ? 'btn-line' : 'btn-ink'}`} disabled={busy}>{content && !live ? 'Save draft' : 'Save changes'}</button>
              {content && !live && <button type="button" className="btn btn-ink" disabled={busy} onClick={() => save('published')}>Publish</button>}
            </div>
          </div>
        </form>
        <section id="proof" className="adm-proof" aria-labelledby="proof-title">
          <h2 id="proof-title">Preview</h2>
          <Preview moduleKey={mod.key} data={data} />
        </section>
      </div>
      {deleting && <DeleteDialog mod={mod} item={saved} usedBy={usedBy} onClose={() => setDeleting(false)} onDelete={remove} />}
    </>
  );
}
