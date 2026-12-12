const Input = ({ name, label, type = "text", ...props }) => {
  return (
    <div className={type === "textarea" || type === "url" ? "md:col-span-2" : ""}>
      <label htmlFor={name} className="text-sm font-medium text-zinc-300">
        {label}
      </label>

      {type === "textarea" ? (
        <textarea id={name} name={name} rows={4} required className="input mt-2" {...props} />
      ) : (
        <input id={name} name={name} required className="input mt-2" {...props} />
      )}
    </div>
  );
};

export default Input;
