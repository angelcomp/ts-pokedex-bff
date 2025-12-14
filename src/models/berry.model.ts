export interface IBerry {
  internalId?: string
  id: number
  name: string
  firmness: string
  flavors: string
  giftType: string
  giftPower: number
  size: number
  smoothness: number
  soilDryness: number
}

export interface IBerryResponse {
  internalId?: string
  id: number
  name: string
  firmness: InnerInfo
  flavors: {
    flavor: InnerInfo
    potency: string
  }[]
  natural_gift_type: InnerInfo
  natural_gift_power: number
  size: number
  smoothness: number
  soil_dryness: number
}

interface InnerInfo {
  name: string
}
