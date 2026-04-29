const BASE_URL = import.meta.env.VITE_POKEAPI_BASE_URL || "https://pokeapi.co/api/v2";

export async function fetchPokemonList(offset=0,limit=20) {
  try {
    const response=await fetch(`${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon list:${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching Pokémon list:",error);
    throw error;
  }
}

export async function fetchPokemonDetail(nameOrId) {
  try {
    const response=await fetch(`${BASE_URL}/pokemon/${nameOrId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon "${nameOrId}":${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching Pokémon "${nameOrId}":`,error);
    throw error;
  }
}

export async function fetchPokemonTypes() {
  try {
    const response=await fetch(`${BASE_URL}/type`);
    if (!response.ok) {
      throw new Error(`Failed to fetch types:${response.status} ${response.statusText}`);
    }
    const data=await response.json();
    return data.results
      .map((t) => t.name)
      .filter((name) => name!=="unknown" && name!=="shadow" && name !=="stellar");
  } catch (error) {
    console.error("Error fetching Pokémon types:",error);
    throw error;
  }
}

export async function fetchPokemonByType(typeName) {
  try {
    const response=await fetch(`${BASE_URL}/type/${typeName}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch type "${typeName}":${response.status} ${response.statusText}`);
    }
    const data=await response.json();
    return data.pokemon.map((entry) => ({
      name: entry.pokemon.name,
      url: entry.pokemon.url,
    }));
  } catch (error) {
    console.error(`Error fetching Pokémon of type "${typeName}":`, error);
    throw error;
  }
}

export async function fetchMultiplePokemonDetails(pokemonList) {
  try {
    const promises=pokemonList.map((p) => fetchPokemonDetail(p.name));
    return await Promise.all(promises);
  } catch (error) {
    console.error("Error fetching multiple Pokémon details:",error);
    throw error;
  }
}
