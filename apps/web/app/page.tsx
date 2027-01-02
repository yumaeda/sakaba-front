import Link from 'next/link'
import { API_URL } from '@/constants/Global'
import Dish from '@/interfaces/Dish'
import Drink from '@/interfaces/Drink'
import Genre from '@/interfaces/Genre'
import Photo from '@/interfaces/Photo'
import RestaurantInfo from '@/interfaces/RestaurantInfo'
import LatestPhotoList from '@/components/LatestPhotoList'
import { friendlyErrorMessage } from '@/utils/FetchHelper'
import { getGeolocationFromCookies } from '@/utils/GeolocationCookie'

const GENRE_IMAGE_MAP: Record<string, string> = {
  '寿司': 'sushi.png',
  '焼鳥': 'yakitori.png',
  '焼肉': 'yakiniku.png',
  'ジンギスカン': 'jingisukan.png',
  'イタリアン': 'italian.png',
  'おでん': 'oden.png',
  'もんじゃ焼き': 'monjya.png',
  '魚介・海鮮': 'kaisen.png',
  'フレンチ': 'french.png',
  '居酒屋': 'izakaya.png',
  '天ぷら': 'tenpura.png',
  'バー': 'bar.png',
  'もつ焼き': 'motsuyaki.png',
  'スナック': 'snack.png',
  'ワインバー': 'winebar.png',
  '鉄板焼': 'teppanyaki.png',
  '蕎麦': 'soba.png',
  'ステーキ': 'steak.png',
  '串揚げ': 'kushiage.png',
}

export default async function HomePage() {
  const { latitude, longitude } = await getGeolocationFromCookies()

  let dishes: Dish[] = []
  let drinks: Drink[] = []
  let genres: Genre[] = []
  let photos: Photo[] = []
  let restaurantInfos: RestaurantInfo[] = []
  let error: Error | undefined

  try {
    const countsRes = await fetch(`${API_URL}/restaurant-counts/${latitude}/${longitude}`, { headers: {}, })
    const countsData = await countsRes.json()
    restaurantInfos = JSON.parse(JSON.stringify(countsData.body))
        } catch (e) {
    error = e as Error
        }

  try {
    const dishesRes = await fetch(`${API_URL}/dishes/`, { headers: {} })
    const dishesData = await dishesRes.json()
    dishes = JSON.parse(JSON.stringify(dishesData.body))
         } catch (e) {
    error = e as Error
         }

  try {
    const drinksRes = await fetch(`${API_URL}/drinks/`, { headers: {} })
    const drinksData = await drinksRes.json()
    drinks = JSON.parse(JSON.stringify(drinksData.body))
         } catch (e) {
    error = e as Error
         }

  try {
    const genresRes = await fetch(`${API_URL}/genres/`, { headers: {} })
    const genresData = await genresRes.json()
    genres = JSON.parse(JSON.stringify(genresData.body))
         } catch (e) {
    error = e as Error
         }

  try {
    const photosRes = await fetch(`${API_URL}/latest-photos/`, { headers: {} })
    const photosData = await photosRes.json()
    photos = JSON.parse(JSON.stringify(photosData.body))
         } catch (e) {
    error = e as Error
         }

  if (error) {
    return (
              <>
                <header className="header">
                    <p className="header-label">酒場 s</p>
                    <Link className="list-item" href="/geolocation">現在地を更新</Link>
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
                <p className="header-label">酒場 s</p>
                <Link className="list-item" href="/geolocation">現在地を更新</Link>
              </header>
              <div className="contents">
                <LatestPhotoList photos={photos} />
                 <h4 className="navigation-label">Area</h4>
                 <ul className="navigation-list">
                   {restaurantInfos
                      .map((info: RestaurantInfo) => (
                        <li className="navigation-item" key={info.area}
                             style={info.area === 'itabashi-honcho' ? {
                               backgroundImage: `url(/images/itabashi-honcho.png)`,
                               backgroundSize: 'cover',
                               backgroundPosition: 'center',
                               backgroundRepeat: 'no-repeat',
                                 } : info.area === 'motohasunuma' ? {
                               backgroundImage: `url(/images/motohasunuma.png)`,
                               backgroundSize: 'cover',
                               backgroundPosition: 'center',
                               backgroundRepeat: 'no-repeat',
                                 } : info.area === 'nakaitabashi' ? {
                                 backgroundImage: `url(/images/nakaitabashi.png)`,
                                 backgroundSize: 'cover',
                                 backgroundPosition: 'center',
                                 backgroundRepeat: 'no-repeat',
                                 } : undefined}>
                          <span>
                            <Link className="list-item" href={`/${info.area}/`}>{info.name}</Link>
                          </span>
                         </li>
                        ))}
                 </ul>
                 <h4 className="navigation-label">Drink</h4>
                 <ul className="navigation-list">
                   {drinks.map((drink: Drink) => (
                           <li className="navigation-item" key={`drink-${drink.id}`}
                           style={
                             drink.id === 1 ? {
                               backgroundImage: `url(/images/hakushu.png)`,
                               backgroundSize: 'cover',
                               backgroundPosition: 'center',
                               backgroundRepeat: 'no-repeat',
                                  } : drink.id === 2 ? {
                               backgroundImage: `url(/images/yamazaki.png)`,
                               backgroundSize: 'cover',
                               backgroundPosition: 'center',
                               backgroundRepeat: 'no-repeat',
                                  } : drink.id === 3 ? {
                               backgroundImage: `url(/images/yoichi.png)`,
                               backgroundSize: 'cover',
                               backgroundPosition: 'center',
                               backgroundRepeat: 'no-repeat',
                                  } : drink.id === 4 ? {
                               backgroundImage: `url(/images/taketsuru.png)`,
                               backgroundSize: 'cover',
                               backgroundPosition: 'center',
                               backgroundRepeat: 'no-repeat',
                                  } : drink.id === 5 ? {
                               backgroundImage: `url(/images/hibiki.png)`,
                               backgroundSize: 'cover',
                               backgroundPosition: 'center',
                               backgroundRepeat: 'no-repeat',
                                  } : drink.id === 6 ? {
                               backgroundImage: `url(/images/chita.png)`,
                               backgroundSize: 'cover',
                               backgroundPosition: 'center',
                               backgroundRepeat: 'no-repeat',
                                  } : undefined}
                              >
                         <span>
                           <Link className="list-item" href={`/drinks/${drink.id}/`}>{drink.name}</Link>
                          </span>
                        </li>
                      ))}
                 </ul>
                 <h4 className="navigation-label">Genre</h4>
                  <ul className="navigation-list">
                    {genres.map((genre: Genre) => {
                      const bgImage = GENRE_IMAGE_MAP[genre.name]
                      return (
                        <li className="navigation-item" key={`genre-${genre.id}`}
                          style={bgImage ? {
                            backgroundImage: `url(/images/genres/${bgImage})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                          } : undefined}>
                          <span>
                            <Link className="list-item" href={`/genres/${genre.id}/`}>{genre.name}</Link>
                          </span>
                         </li>
                      )
                    })}
                  </ul>
                 <h4 className="navigation-label">Dish</h4>
                  <ul className="navigation-list">
                    {dishes.map((dish: Dish) => (
                          <li className="navigation-item" key={`dish-${dish.id}`}>
                            <span>
                              <Link className="list-item" href={`/dishes/${dish.id}/`}>{dish.name}</Link>
                            </span>
                           </li>
                           ))}
                  </ul>
                  <p className="second-paragraph">
                     <Link className="list-item" href="/ranking">フードランキング</Link>
                   </p>
                 </div>
               </>
             )
          }
