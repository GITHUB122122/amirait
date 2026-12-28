'use client';

import { useEffect, useState } from 'react';
import { call } from './client';
import { Dialog } from './Dialogs';

function Picker({ onPick, onClose }) {
  const [state, setState] = useState({ items: null, error: '' });
  useEffect(() => {
    call('GET', 'media')
      .then(({ items }) => setState({ items: items.filter((i) => i.status === 'published'), error: '' }))
      .catch((err) => setState({ items: [], error: err.message }));
  }, []);
  return (
    <Dialog title="Choose an image" className="is-wide" onClose={onClose}>
      {state.error && <p className="adm-form-error" role="alert">{state.error}</p>}
      {!state.items && <p>Loading images</p>}
      <ul className="adm-picker">
        {state.items?.map((m) => (
          <li key={m.id}><button type="button" onClick={() => onPick(m)}><img src={m.src} alt="" loading="lazy" /><span>{m.name}</span></button></li>
        ))}
      </ul>
      <div className="adm-dialog-acts">
        <a className="text-link" href="/admin/media/new" target="_blank" rel="noopener">Upload a new image in another tab</a>
        <button type="button" className="btn btn-line" onClick={onClose}>Cancel</button>
      </div>
    </Dialog>
  );
}

/* One form control. `set` merges a patch into the item, so a field can also fill a related one. */
export default function Field({ field, data, error, set }) {
  const [picking, setPicking] = useState(false);
  const [upload, setUpload] = useState({ busy: false, error: '' });
  const { name, label, type } = field;
  const value = data[name];
  const [locked] = useState(type === 'upload' && Boolean(data.id && value)); // judged on the item as it was opened
  const id = `f-${name}`;
  const problem = upload.error || error;
  const describedBy = [field.help && `${id}-help`, problem && `${id}-error`].filter(Boolean).join(' ') || undefined;
  const common = { id, name, 'aria-invalid': problem ? true : undefined, 'aria-describedby': describedBy };
  const change = (e) => set({ [name]: e.target.value });
  const grouped = ['checks', 'image', 'images'].includes(type);

  async function send(e) {
    const file = e.target.files[0];
    if (!file) return;
    setUpload({ busy: true, error: '' });
    try {
      const body = new FormData();
      body.append('file', file);
      const saved = await call('POST', 'upload', body);
      set({ ...saved, name: data.name || file.name.slice(0, 160) });
      setUpload({ busy: false, error: '' });
    } catch (err) {
      setUpload({ busy: false, error: err.message });
    }
  }

  function pick(image) {
    if (type === 'images') set({ [name]: [...new Set([...value, image.src])] });
    else set({ [name]: image.src, ...(field.altField && { [field.altField]: image.alt }) });
    setPicking(false);
  }

  let control;
  if (type === 'textarea') control = <textarea {...common} rows={field.rows} value={value} onChange={change} />;
  else if (type === 'lines') control = <textarea {...common} rows={field.rows} value={value.join('\n')} onChange={(e) => set({ [name]: e.target.value ? e.target.value.split('\n') : [] })} />;
  else if (type === 'slug') control = <div className="adm-slug"><span>{field.prefix}</span><input {...common} value={value} onChange={change} spellCheck={false} autoCapitalize="none" /></div>;
  else if (type === 'checks') {
    control = (
      <div className="adm-checks">
        {field.options.map((o) => (
          <label key={o.id}>
            <input type="checkbox" checked={value.includes(o.id)} onChange={(e) => set({ [name]: e.target.checked ? [...value, o.id] : value.filter((v) => v !== o.id) })} />
            {o.label}
          </label>
        ))}
      </div>
    );
  } else if (type === 'image' || type === 'images') {
    const list = type === 'images' ? value : value ? [value] : [];
    control = (
      <div className="adm-images">
        {list.map((src, i) => (
          <div key={src}>
            <img src={src} alt="" />
            <button type="button" className="adm-act" onClick={() => set({ [name]: type === 'images' ? value.filter((v) => v !== src) : '' })}>
              Remove<span className="sr-only"> {label.toLowerCase()} {type === 'images' ? i + 1 : ''}</span>
            </button>
          </div>
        ))}
        <button id={id} type="button" className="btn btn-line" aria-describedby={describedBy} onClick={() => setPicking(true)}>
          {type === 'images' ? 'Add image' : value ? 'Change image' : 'Choose image'}<span className="sr-only"> for {label.toLowerCase()}</span>
        </button>
      </div>
    );
  } else if (type === 'upload') {
    control = locked ? <p>The file stays the same because projects may be using it. To replace it, add a new image.</p> : <input {...common} type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={send} disabled={upload.busy} />;
  } else if (type === 'select') {
    control = (
      <select {...common} value={value} onChange={change}>
        <option value="">Choose one</option>
        {field.options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    );
  } else if (type === 'bool') {
    return (
      <div className="adm-field adm-checks">
        <label><input type="checkbox" checked={value} onChange={(e) => set({ [name]: e.target.checked })} />{label}</label>
      </div>
    );
  } else control = <input {...common} type={type} value={value} onChange={change} />;

  const optional = !field.required && <span className="opt"> (optional)</span>;
  const Wrap = grouped ? 'fieldset' : 'div';
  return (
    <Wrap className="adm-field">
      {grouped ? <legend>{label}{optional}</legend> : <label htmlFor={id}>{label}{optional}</label>}
      {control}
      {upload.busy && <p className="adm-help" role="status">Uploading</p>}
      {field.help && <p className="adm-help" id={`${id}-help`}>{field.help}</p>}
      {type === 'upload' && !locked && <p className="adm-help">JPG, PNG, WebP or AVIF, up to 4 MB. Large images are resized.</p>}
      {problem && <p className="adm-error" id={`${id}-error`}>{problem}</p>}
      {picking && <Picker onPick={pick} onClose={() => setPicking(false)} />}
    </Wrap>
  );
}
