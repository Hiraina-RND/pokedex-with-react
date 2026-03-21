function PokemonCard({ pokemon }) {
    return (
        <div className="flex flex-col items-center border p-4 rounded shadow text-center">
            <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
                alt={pokemon.name}
            />
            <h2 className="font-semibold">{pokemon.name}</h2>
            <div className="types flex flex-row justify-center gap-1">
                <p className="font-bold">Types: </p>
                {pokemon.types.map(type => {
                    return <p>{type}</p>
                })}
            </div>
        </div>
    );
}

export default PokemonCard;