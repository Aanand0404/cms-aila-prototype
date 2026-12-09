type Base = { label: string; id: string; required?: boolean; error?: string; hint?: string };

const control = "w-full h-[44px] rounded-[6px] border bg-surface px-3 text-[14px] text-heading placeholder:text-muted";

function Wrap({ label, id, required, error, hint, children }: Base & { children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-semibold text-heading mb-1.5">
        {label} {required && <span className="text-danger" aria-hidden>*</span>}
      </label>
      {children}
      {error ? <p id={`${id}-err`} className="mt-1 text-[12px] text-danger">{error}</p> : hint ? <p className="mt-1 text-[12px] text-muted">{hint}</p> : null}
    </div>
  );
}

export function TextField({ label, id, required, error, hint, ...rest }: Base & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Wrap label={label} id={id} required={required} error={error} hint={hint}>
      <input id={id} required={required} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={`${control} ${error ? "border-danger" : "border-line"}`} {...rest} />
    </Wrap>
  );
}

export type Option = string | { value: string; label: string };

export function SelectField({ label, id, required, error, hint, options, ...rest }: Base & { options: Option[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Wrap label={label} id={id} required={required} error={error} hint={hint}>
      <select id={id} required={required} aria-invalid={!!error} className={`${control} ${error ? "border-danger" : "border-line"}`} {...rest}>
        <option value="">Choose…</option>
        {options.map((o) => {
          const v = typeof o === "string" ? o : o.value;
          const l = typeof o === "string" ? o : o.label;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
    </Wrap>
  );
}

export function TextArea({ label, id, required, error, hint, ...rest }: Base & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Wrap label={label} id={id} required={required} error={error} hint={hint}>
      <textarea id={id} required={required} aria-invalid={!!error} className={`w-full rounded-[6px] border bg-surface px-3 py-2 text-[14px] text-heading ${error ? "border-danger" : "border-line"}`} rows={4} {...rest} />
    </Wrap>
  );
}
