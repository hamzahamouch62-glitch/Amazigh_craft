function FormField({ label, name, type = 'text', value, error, onChange, placeholder, options }) {
  const classe = error ? 'champ-saisie invalide' : 'champ-saisie';

  return (
    <div className="champ">
      <label htmlFor={name}>{label}</label>
      {options ? (
        <select id={name} name={name} value={value} onChange={onChange} className={classe}>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={classe}
        />
      )}
      {error && <p className="champ-erreur">{error}</p>}
    </div>
  );
}

export default FormField;
