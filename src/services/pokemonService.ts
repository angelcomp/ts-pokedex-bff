import axios from 'axios'

export const fetchedPokemonData = async (id: string) => {
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching pokemon data for id ${id}: ${error}`)
  }
}
