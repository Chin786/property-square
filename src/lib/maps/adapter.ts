/**
 * Google Maps API Adapter with Fallback Mode
 */

export interface LocationCoordinates {
  lat: number
  lng: number
}

export interface GeocodeResult {
  address: string
  locality: string
  city: string
  state: string
  coordinates: LocationCoordinates
  place_id?: string
}

export class MapsAdapter {
  private static apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY

  /**
   * Geocode an address string into lat/lng coordinates
   */
  static async geocode(address: string): Promise<GeocodeResult> {
    if (!this.apiKey) {
      // Fallback mode: Returns default Indore coordinates
      return {
        address,
        locality: 'Vijay Nagar',
        city: 'Indore',
        state: 'Madhya Pradesh',
        coordinates: { lat: 22.7533, lng: 75.8937 }, // Vijay Nagar, Indore
        place_id: 'fallback_place_indore'
      }
    }

    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${this.apiKey}`
      )
      const data = await response.json()

      if (data.status === 'OK' && data.results.length > 0) {
        const result = data.results[0]
        const { lat, lng } = result.geometry.location

        return {
          address: result.formatted_address,
          locality: this.extractComponent(result, 'sublocality') || 'Indore',
          city: this.extractComponent(result, 'locality') || 'Indore',
          state: this.extractComponent(result, 'administrative_area_level_1') || 'Madhya Pradesh',
          coordinates: { lat, lng },
          place_id: result.place_id
        }
      }
    } catch (err) {
      console.warn('Google Maps Geocode API Error, using fallback:', err)
    }

    // Default Fallback
    return {
      address,
      locality: 'Indore',
      city: 'Indore',
      state: 'Madhya Pradesh',
      coordinates: { lat: 22.7196, lng: 75.8577 }
    }
  }

  /**
   * Calculate distance between two coordinates in kilometers (Haversine formula)
   * Used for duplicate property fingerprinting
   */
  static calculateDistance(coord1: LocationCoordinates, coord2: LocationCoordinates): number {
    const R = 6371 // Radius of Earth in KM
    const dLat = this.toRadians(coord2.lat - coord1.lat)
    const dLng = this.toRadians(coord2.lng - coord1.lng)
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(coord1.lat)) *
        Math.cos(this.toRadians(coord2.lat)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2)

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  private static toRadians(deg: number): number {
    return deg * (Math.PI / 180)
  }

  private static extractComponent(result: any, type: string): string | null {
    const component = result.address_components?.find((c: any) => c.types.includes(type))
    return component ? component.long_name : null
  }
}
