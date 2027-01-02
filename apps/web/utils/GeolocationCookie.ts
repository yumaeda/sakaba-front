import { cookies } from 'next/headers'
import { BASE_LATITUDE, BASE_LONGITUDE } from '@/constants/Global'
import { LATITUDE_KEY, LONGITUDE_KEY } from '@/constants/StorageKeys'

export async function getGeolocationFromCookies(): Promise<{ latitude: string; longitude: string }> {
  const cookieStore = await cookies()
  const latitude = cookieStore.get(LATITUDE_KEY)?.value || BASE_LATITUDE
  const longitude = cookieStore.get(LONGITUDE_KEY)?.value || BASE_LONGITUDE
  return { latitude, longitude }
}
