import AddonsData from "../addons.json";

export default function Filters({ query, setQuery, type, setType }) {

  
  const addons = AddonsData.addons
  const types = [...new Set(addons.map(addon => addon.type))];


  return (
    <section className="filters">
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Wpisz nazwę addona..."
        />

        <h6>Wybierz typ dodatku:</h6>
        <ul>
          {types.map((selectedType) => (
            <li>
               <button
                  key={type}
                  className={type === selectedType ? "active" : ""}
                  onClick={() => setType(type === selectedType ? "" : selectedType)}>
        {selectedType}
    </button>
            </li>
        ))}
        </ul>
        
      </form>
    </section>
  );
}
