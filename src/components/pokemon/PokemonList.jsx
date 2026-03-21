import { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard.jsx";

function PokemonList( { selectedType } ) {
    const [pokemons, setPokemons] = useState([]);

    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon?limit=10000")
            .then((res) => res.json())
            .then(async (data) => {
                const detailedPokemons = await Promise.all(
                    data.results.map(async (pokemon, index) => {
                        const res = await fetch(pokemon.url);
                        const details = await res.json();

                        return {
                            id: index + 1,
                            name: pokemon.name,
                            types: details.types.map(t => t.type.name)
                        };
                    })
                );

                setPokemons(detailedPokemons);
            });
    }, []);

    const filteredPokemons = selectedType
        ? pokemons.filter((p) => p.types.includes(selectedType))
        : pokemons;

    return (
        <div className="grid grid-cols-4 gap-4 p-4 pt-24">
            {filteredPokemons.map((pokemon) => (
                <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
        </div>
    );
}

export default PokemonList;