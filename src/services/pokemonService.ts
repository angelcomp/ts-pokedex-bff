import axios from 'axios'
import prisma from '../../prisma/prismaClient'
import {
  IPokemon,
  IPokemonAbility,
  IPokemonResponse,
  IPokemonStats,
} from '../models/pokemon.model'

export const fetchedPokemonData = async (id: string): Promise<IPokemon> => {
  //fazer primeiro a pesquisa no db se existe
  const cached = await prisma.pokemon.findUnique({
    where: { id: Number(id) },
  })

  if (cached) {
    console.log('cached:', cached)
    return cached
  }
  console.log('Fetching new data from PokeAPI...')
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`)
    const pokeResponse: IPokemonResponse = response.data
    const pokemon = {
      name: pokeResponse.name,
      id: pokeResponse.id,
      sprite: response.data.sprites.other['official-artwork'].front_default,
      height: pokeResponse.height,
      weight: pokeResponse.weight,
      stats: pokeResponse.stats
        .map((item: IPokemonStats) => `${item.stat.name}: ${item.base_stat}`)
        .join(', '),
      types: pokeResponse.types
        .map((item: { type: { name: string } }) => item.type.name)
        .join(', '),
      abilities: pokeResponse.abilities
        .map((item: IPokemonAbility) => item.ability.name)
        .join(', '),
    }

    await prisma.pokemon.create({
      data: pokemon,
    })
    return pokemon
  } catch (error) {
    const log = `Error fetching pokemon data for id ${id}`
    console.error(log, error)
    return Promise.reject(log)
  }
}
