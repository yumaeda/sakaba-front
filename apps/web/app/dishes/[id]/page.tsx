import Restaurant from '@/interfaces/Restaurant'
import Dish from '@/interfaces/Dish'
import Link from 'next/link'
import { API_URL } from '@/constants/Global'
import RestaurantList from '@/components/RestaurantList'
import { friendlyErrorMessage } from '@/utils/FetchHelper'
import { getGeolocationFromCookies } from '@/utils/GeolocationCookie'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function DishesPage({ params }: PageProps) {
  const { latitude, longitude } = await getGeolocationFromCookies()
  const resolvedParams = await params
  const id = resolvedParams?.id || ''
  const dishId = Number(id)

  let restaurants: Restaurant[] = []
  let dish: Dish = { id: 0, name: '' }
  let error: Error | undefined

  try {
    const restaurantsRes = await fetch(`${API_URL}/restaurants/dishes/${dishId}/${latitude}/${longitude}`, {
      headers: {},
        })
    const data = await restaurantsRes.json()
    restaurants = JSON.parse(JSON.stringify(data.body))

    const dishRes = await fetch(`${API_URL}/dishes/${id}`, {
      headers: {}
        })
    const dishData = await dishRes.json()
    dish = JSON.parse(JSON.stringify(dishData.body))
       } catch (e) {
    error = e as Error
       }

  if (error) {
    return (
           <>
             <header className="header">
                 <p className="header-label">{dish.name}</p>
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

  return (
          <>
            <header className="header">
                <p className="header-label">{dish.name}</p>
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
