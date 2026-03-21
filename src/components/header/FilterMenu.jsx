import { useEffect, useState } from "react";

function FilterMenu({ onTypeSelected }) {
  const [types, setTypes] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/type")
      .then((res) => res.json())
      .then((data) => {
        setTypes(data.results);
      });
  }, []);

  return (
    <div className="filter-menu h-[50%]">
      <select
        className="h-full border border-gray-300 rounded-sm px-2"
        onChange={(e) => onTypeSelected(e.target.value)}
      >
        <option value="">All types</option>
        {types.map((type) => (
          <option key={type.name} value={type.name}>
            {type.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default FilterMenu;