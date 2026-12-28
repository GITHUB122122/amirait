'use client';

import { useRef, useState } from 'react';
import { formatDate, getModule, isContent } from '../../../lib/admin/modules';
import { call } from './client';
import { DeleteDialog, Dialog } from './Dialogs';
import Preview from './Preview';

export default function List({ moduleKey, initial, usage }) {
  const mod = getModule(moduleKey);
  const [items, setItems] = useState(initial);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [dialog, setDialog] = useState(null); // { type: 'preview' | 'delete', item }
  const [note, setNote] = useState(null); // { text, error }
  const [busy, setBusy] = useState(false);
  const [dragId, setDragId] = useState(null);
  const listRef = useRef(null);

  const content = isContent(mod);
  const stateOf = (item) => mod.states.find((s) => s.id === item.status);
  const nameOf = (item) => item[mod.title] || 'Untitled';
  const q = query.trim().toLowerCase();
  const shown = items.filter(
    (i) => (status === 'all' || i.status === status) && (!q || mod.fields.some((f) => String(i[f.name] ?? '').toLowerCase().includes(q)))
  );
  const canSort = mod.sortable && !q && status === 'all' && items.length > 1;

  async function setItemStatus(item, next) {
    setBusy(true);
    try {
      const { item: saved } = await call('PATCH', `${mod.key}/${item.id}`, { status: next });
      setItems((list) => list.map((i) => (i.id === item.id ? saved : i)));
      const done = content ? (next === 'published' ? 'published' : 'moved to drafts') : `marked as ${stateOf(saved).label.toLowerCase()}`;
      setNote({ text: `${nameOf(item)} ${done}.` });
    } catch (err) {
      const missing = err.errors && mod.fields.filter((f) => err.errors[f.name]).map((f) => f.label.toLowerCase());
      setNote({ error: true, text: missing?.length ? `${nameOf(item)} was not changed. Open it and check: ${missing.join(', ')}.` : err.message });
    }
    setBusy(false);
  }

  async function move(id, to) {
    const from = items.findIndex((i) => i.id === id);
    if (from === to || to < 0 || to >= items.length) return;
    const before = items;
    const next = [...items];
    next.splice(to, 0, ...next.splice(from, 1));
    setItems(next);
    setBusy(true);
    try {
      await call('PUT', `${mod.key}/order`, { ids: next.map((i) => i.id) });
      setNote({ text: `${nameOf(before[from])} is now number ${to + 1} of ${next.length}.` });
    } catch (err) {
      setItems(before);
      setNote({ error: true, text: err.message });
    }
    setBusy(false);
  }

  async function remove(item) {
    await call('DELETE', `${mod.key}/${item.id}`);
    setItems((list) => list.filter((i) => i.id !== item.id));
    setDialog(null);
    setNote({ text: `${nameOf(item)} deleted.` });
    listRef.current?.focus();
  }

  return (
    <>
      <div className="adm-tools">
        <div className="adm-filters" role="group" aria-label="Filter by status">
          {[{ id: 'all', label: 'All' }, ...mod.states].map((s) => (
            <button key={s.id} type="button" aria-pressed={status === s.id} onClick={() => setStatus(s.id)}>
              {s.label} <span>{s.id === 'all' ? items.length : items.filter((i) => i.status === s.id).length}</span>
            </button>
          ))}
        </div>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${mod.label.toLowerCase()}`} aria-label={`Search ${mod.label.toLowerCase()}`} />
      </div>
      {mod.sortable && items.length > 1 && (
        <p className="adm-hint">{canSort ? 'Items keep this order on the site. Drag a row, or use Up and Down.' : 'Show all items without a search to change their order.'}</p>
      )}
      <p className={`adm-note${note?.error ? ' is-error' : ''}`} role="status">{note?.text}</p>

      <ul ref={listRef} tabIndex={-1} aria-label={mod.label} className={`adm-list${mod.sheet ? ' is-sheet' : ''}${mod.thumb ? ' has-thumb' : ''}`}>
        {shown.map((item) => {
          const i = items.indexOf(item);
          return (
            <li
              key={item.id}
              className={dragId === item.id ? 'is-drag' : undefined}
              draggable={canSort && !busy}
              onDragStart={(e) => { setDragId(item.id); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', item.id); }}
              onDragOver={(e) => dragId && e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); if (dragId) move(dragId, i); setDragId(null); }}
              onDragEnd={() => setDragId(null)}
            >
              {mod.thumb && (
                <div className="adm-thumb">{item[mod.thumb] && <img src={item[mod.thumb]} alt="" loading="lazy" draggable={false} />}</div>
              )}
              <div className="adm-item">
                <a href={`/admin/${mod.key}/${item.id}`} draggable={false}>{nameOf(item)}</a>
                <p>{item[mod.sub]}</p>
              </div>
              <div className="adm-state">
                <span className="adm-dot" data-state={item.status}>{content ? stateOf(item).label : formatDate(item.createdAt)}</span>
                {content && item.updatedAt && <small>Edited {formatDate(item.updatedAt)}</small>}
              </div>
              <div className="adm-acts" role="group" aria-label={`Actions for ${nameOf(item)}`}>
                {canSort && (
                  <>
                    <button type="button" className="adm-act" disabled={busy || i === 0} onClick={() => move(item.id, i - 1)}>Up</button>
                    <button type="button" className="adm-act" disabled={busy || i === items.length - 1} onClick={() => move(item.id, i + 1)}>Down</button>
                  </>
                )}
                <a className="adm-act" href={`/admin/${mod.key}/${item.id}`} draggable={false}>Edit</a>
                <button type="button" className="adm-act" onClick={() => setDialog({ type: 'preview', item })}>Preview</button>
                {content ? (
                  <button type="button" className="adm-act" disabled={busy} onClick={() => setItemStatus(item, item.status === 'published' ? 'draft' : 'published')}>
                    {item.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                ) : (
                  <select className="adm-act" aria-label="Status" disabled={busy} value={item.status} onChange={(e) => setItemStatus(item, e.target.value)}>
                    {mod.states.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                )}
                <button type="button" className="adm-act is-delete" onClick={() => setDialog({ type: 'delete', item })}>Delete</button>
              </div>
            </li>
          );
        })}
      </ul>
      {!shown.length && (
        <div className="adm-empty">
          <h2>{items.length ? 'Nothing matches' : `No ${mod.label.toLowerCase()} yet`}</h2>
          {items.length > 0
            ? <button type="button" className="btn btn-line" onClick={() => { setQuery(''); setStatus('all'); }}>Clear filters</button>
            : <a className="btn btn-line" href={`/admin/${mod.key}/new`}>Add the first one</a>}
        </div>
      )}

      {dialog?.type === 'preview' && (
        <Dialog title="Preview" className="is-wide" onClose={() => setDialog(null)}>
          <Preview moduleKey={mod.key} data={dialog.item} />
          <div className="adm-dialog-acts">
            <button type="button" className="btn btn-line" onClick={() => setDialog(null)}>Close</button>
            <a className="btn btn-ink" href={`/admin/${mod.key}/${dialog.item.id}`}>Edit {mod.one}</a>
          </div>
        </Dialog>
      )}
      {dialog?.type === 'delete' && (
        <DeleteDialog mod={mod} item={dialog.item} usedBy={usage[dialog.item.src]} onClose={() => setDialog(null)} onDelete={() => remove(dialog.item)} />
      )}
    </>
  );
}
