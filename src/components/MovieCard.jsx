import { FavoriteButton } from './FavoriteButton' ;

export function MovieCard({ name,image,rating,description} )
{
  return (
    <article className="movie-card">
      <div className="movie-card__image-wrapper">
        <img src={image} alt={name} className="movie-card__image" />
        <div className="movie-card__favorite">
          <FavoriteButton movieName={name} />
        </div>
        <div className="movie-card__rating">IMDb: {rating}</div>
      </div>
      <div className="movie-card__content">
        <h2 className="movie-card__title">{name}</h2>
        <p className="movie-card__description">{description}</p>
      </div>
    </article>
  );
}