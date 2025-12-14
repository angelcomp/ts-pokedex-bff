import axios from 'axios'
import prisma from '../../prisma/prismaClient'
import { IBerry, IBerryResponse } from '../models/berry.model'

export const fetchedBerryData = async (id: string): Promise<IBerry> => {
  //fazer primeiro a pesquisa no db se existe
  const cached = await prisma.berry.findUnique({
    where: { id: Number(id) },
  })

  if (cached) {
    console.log('cached:', cached)
    return cached
  }
  console.log('Fetching new data from PokeAPI...')
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/berry/${id}`)
    const bResponse: IBerryResponse = response.data
    console.log(bResponse)
    const berry: IBerry = {
      id: bResponse.id,
      name: bResponse.name,
      firmness: bResponse.firmness.name,
      flavors: bResponse.flavors.map((item) => `${item.flavor.name}: ${item.potency}`).join(', '),
      giftType: bResponse.natural_gift_type.name,
      giftPower: bResponse.natural_gift_power,
      size: bResponse.size,
      smoothness: bResponse.smoothness,
      soilDryness: bResponse.soil_dryness
    }

    await prisma.berry.create({
      data: berry
    })
    
    return berry
  } catch (error) {
    const log = `Error fetching berry data for id ${id}`
    console.error(log, error)
    return Promise.reject(log)
  }
}
