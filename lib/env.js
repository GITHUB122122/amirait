/* Reads a setting and forgives the common slip of pasting NAME=value into the value itself. Never logs values. */
export function env(name, { required = false } = {}) {
  let value = (process.env[name] || '').trim();
  if (value.startsWith(`${name}=`)) value = value.slice(name.length + 1).trim();
  if (!value && required) throw new Error(`${name} is not set. See .env.example.`);
  return value;
}
