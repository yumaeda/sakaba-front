import Restaurant from '@/interfaces/Restaurant'
import Genre from '@/interfaces/Genre'
import Link from 'next/link'
import { API_URL } from '@/constants/Global'
import RestaurantList from '@/components/RestaurantList'
import { friendlyErrorMessage } from '@/utils/FetchHelper'
import { getGeolocationFromCookies } from '@/utils/GeolocationCookie'
import { GENRE_IMAGE_MAP } from '@/utils/genreImages'

interface PageProps {
  params: Promise<{ id: string }>
}


export default async function GenresPage({ params }: PageProps) {
  const { latitude, longitude } = await getGeolocationFromCookies()
  const resolvedParams = await params
  const id = resolvedParams?.id || ''

  let restaurants: Restaurant[] = []
  let genre: Genre = { id: 0, name: '' }
  let error: Error | undefined

  try {
    const restaurantsRes = await fetch(`${API_URL}/restaurants/genres/${id}/${latitude}/${longitude}`, {
      headers: {},
         })
    const data = await restaurantsRes.json()
    restaurants = JSON.parse(JSON.stringify(data.body))

    const genreRes = await fetch(`${API_URL}/genres/${id}`, {
      headers: {}
         })
    const genreData = await genreRes.json()
    genre = JSON.parse(JSON.stringify(genreData.body))
        } catch (e) {
    error = e as Error
        }

  const backgroundImage = GENRE_IMAGE_MAP[genre.name]

  const headerStyle = backgroundImage
    ? {
        backgroundImage: `url(/images/genres/${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }
    : undefined

  if (error) {
    return (
             <>
               <header className="header" style={headerStyle}>
                   <p className="header-label">{genre.name}</p>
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
                <header className="header" style={headerStyle}>
                    <p className="header-label">{genre.name}</p>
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
