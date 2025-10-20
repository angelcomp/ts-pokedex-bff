import axios from 'axios'
import prisma from '../../prisma/prismaClient'
import { IPokemon } from '../models/pokemon.model'

export const fetchedPokemonData = async (id: string): Promise<IPokemon> => {
  //fazer primeiro a pesquisa no db se existe
  const cached = await prisma.pokemon.findUnique({
    where: { externalId: Number(id) },
  })

  if (cached) {
    console.log('cached:', cached)
    return cached
  }

  console.log('Fetching new data from PokeAPI...')
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`)
    const pokemon = {
      name: response.data.name,
      externalId: response.data.id,
      types: response.data.types
        .map((item: { type: { name: string } }) => item.type.name)
        .join(', '),
      sprite: response.data.sprites.other['official-artwork'].front_default,
      stats: String(response.data.id),
      height: response.data.height,
      weight: response.data.weight,
      abilities: response.data.abilities
        .map((item: { ability: { name: string } }) => item.ability.name)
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
