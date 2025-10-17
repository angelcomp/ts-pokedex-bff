import { Request, Response } from 'express'
import { fetchedPokemonData } from '../services/pokemonService'

export const getPokemon = async (req: Request, res: Response) => {
  const id = req.params.id as string

  if (!id) {
    res.status(400).json({ message: 'id não fornecido' })
    return
  }

  try {
    const data = await fetchedPokemonData(id)
    console.log(data)
    res.json({ id: id, data })
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar dados do pokemon' })
  }
}
