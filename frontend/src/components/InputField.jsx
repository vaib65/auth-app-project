const InputField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  required = false,
  autoComplete,
}) => {
  return (
    <>
      <div className="space-y-1">
        {label && (
          <label
            htmlFor={name}
            className="block text-sm font-medium text-slate-700"
          >
            {label}
          </label>
        )}
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className="w-full border px-4 py-2 rounded text-sm outline-none focus:ring focus:ring-indigo-200"
        />
      </div>
    </>
  );
};

export default InputField;
