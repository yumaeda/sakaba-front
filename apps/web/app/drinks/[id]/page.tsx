import Restaurant from '@/interfaces/Restaurant'
import Drink from '@/interfaces/Drink'
import Link from 'next/link'
import { API_URL, BASE_LATITUDE, BASE_LONGITUDE } from '@/constants/Global'
import { LATITUDE_KEY, LONGITUDE_KEY } from '@/constants/StorageKeys'
import RestaurantList from '@/components/RestaurantList'
import { friendlyErrorMessage } from '@/utils/FetchHelper'
import { cookies } from 'next/headers'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function DrinksPage({ params }: PageProps) {
  const cookieStore = await cookies()
  const latitude = cookieStore.get(LATITUDE_KEY)?.value || BASE_LATITUDE
  const longitude = cookieStore.get(LONGITUDE_KEY)?.value || BASE_LONGITUDE
  const resolvedParams = await params
  const id = resolvedParams?.id || ''
  const drinkId = Number(id)

  let restaurants: Restaurant[] = []
  let drink: Drink = { id: 0, name: '' }
  let error: Error | undefined

  try {
    const restaurantsRes = await fetch(`${API_URL}/restaurants/drinks/${drinkId}/${latitude}/${longitude}`, {
      headers: {},
            })
    const data = await restaurantsRes.json()
    restaurants = JSON.parse(JSON.stringify(data.body))

    const drinkRes = await fetch(`${API_URL}/drinks/${id}`, {
      headers: {}
            })
    const drinkData = await drinkRes.json()
    drink = JSON.parse(JSON.stringify(drinkData.body))
         } catch (e) {
    error = e as Error
         }

  if (error) {
    return (
               <>
                 <header className="header">
                     <p className="header-label">{drink.name}</p>
                     <Link href="/">
                       <span className="list-item">Back</span>
                     </Link>
                   </header>
                   <div className="contents">
                     <div className="error-message">{friendlyErrorMessage(error)}</div>
                   </div>
                 </>
                )
               }

  const drinkImages: Record<number, string> = {
    1: 'hakushu',
    2: 'yamazaki',
    3: 'yoichi',
    4: 'taketsuru',
    5: 'hibiki',
    6: 'chita',
    }

  const drinkStyle = drinkImages[drinkId]
     ? {
        backgroundImage: `url(/images/${drinkImages[drinkId]}.png)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        }
     : undefined

  return (
               <>
                 <header className="header" style={drinkStyle}>
                     <p className="header-label">{drink.name}</p>
                     <Link href="/">
                       <span className="list-item">Back</span>
                     </Link>
                   </header>
                   <div className="contents">
                     <RestaurantList restaurants={restaurants} />
                   </div>
                 </>
              )
            }
