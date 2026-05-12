import React, { useEffect,useState } from 'react';
export function FavoriteButton() {
    const [isFavorite,setIsFavorite]=useState(false)

    /*useEffect(()=>{
        console.log('!!')
    },[isFavorite])
    */
    return (<button onClick={()=> setIsFavorite(!isFavorite)}>
        {isFavorite ?'добавлено' : 'не добавлено'}
        </button>
    )
}
