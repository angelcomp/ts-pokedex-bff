import { Request, Response } from 'express'
import { fetchedPokemonData } from '../services/pokemonService'

export const getPokemon = async (req: Request, res: Response) => {
  const id = req.params.id as string

  //pegar os dados da request e fazer validaçao (zod) se ele foi fornecido
  if (!id) {
    res.status(400).json({ message: 'id não fornecido' })
    return
  }
  
  const response = await fetchedPokemonData(id)

  res.json(response)
}
