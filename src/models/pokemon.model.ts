export interface IPokemon {
  internalId?: string
  id: number
  name: string
  types: string
  sprite: string
  stats: string
  height: number
  weight: number
  abilities: string
}

export interface IPokemonResponse {
  internalId?: string
  id: number
  name: string
  types: IPokemontypes[]
  sprites: IPokemonSprites
  stats: IPokemonStats[]
  height: number
  weight: number
  abilities: IPokemonAbility[]
}

export interface IPokemonStats {
  base_stat: number
  stat: {
    name: string
  }
}
export interface IPokemonAbility {
  ability: {
    name: string
  }
}
export interface IPokemontypes {
  type: {
    name: string
  }
}
export interface IPokemonSprites {
  sprites: {
    other: {
      ['official-artwork']: {
        front_default: string
      }
    }
  }
}
