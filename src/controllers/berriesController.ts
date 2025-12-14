import { Request, Response } from 'express'
import { fetchedBerryData } from '../services/berryService'

export const getBerry = async (req: Request, res: Response) => {
  const id = req.params.id as string

  //pegar os dados da request e fazer validaçao (zod) se ele foi fornecido
  if (!id) {
    res.status(400).json({ message: 'id não fornecido' })
    return
  }
  
  const response = await fetchedBerryData(id)

  res.json(response)
}
