import { useEffect, useState } from 'react';

export function FavoriteButton( {movieName } ) {
    /*useEffect(()=>{
        console.log('!!')
    },[isFavorite])
    */
  const [isFavorite, setIsFavorite] = useState(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites'))||[];
    return favorites.includes(movieName);
  });

  
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites'))||[];
    if (isFavorite && !favorites.includes(movieName)) {
      localStorage.setItem(
        'favorites',
        JSON.stringify([...favorites, movieName])
      );
    }
    if (!isFavorite) {
      localStorage.setItem(
        'favorites',
        JSON.stringify(favorites.filter((name) => name !== movieName))
      );
    }
  }, [isFavorite, movieName]);

  return (
    <button
      type="button"
      className={`favorite-button ${isFavorite ? 'favorite-button--active' : ''}`}
      onClick={() => setIsFavorite((prevValue) => !prevValue)}
    >
      {isFavorite ? '★' : '☆'}
    </button>
  );
}

 
       
   

