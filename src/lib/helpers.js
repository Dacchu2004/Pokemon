
export function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function padId(id) {
  return String(id).padStart(3, "0");
}

export function extractIdFromUrl(url) {
  const parts = url.split("/").filter(Boolean);
  return Number(parts[parts.length - 1]);
}

export function getPokemonSpriteUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function getPokemonFallbackSprite(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function formatHeight(decimetres) {
  return (decimetres / 10).toFixed(1) + " m";
}

export function formatWeight(hectograms) {
  return (hectograms / 10).toFixed(1) + " kg";
}

export function formatAbilityName(name) {
  return name
    .split("-")
    .map((word) => capitalize(word))
    .join(" ");
}

export function formatMoveName(name) {
  return name
    .split("-")
    .map((word) => capitalize(word))
    .join(" ");
}
