import {useEffect, useState } from 'react';
import './App.css';
import { MovieCard } from './components/MovieCard';
import { MOVIES } from './movies.data';
import { useDebounce } from './hooks/useDebounce';

function App()
 {
  const [searchTerm,setSearchTerm]=  useState('');

  const [theme,setTheme]= useState('dark');
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if(savedTheme) {
      setTheme(savedTheme);
    }
  },[] );
   useEffect(() => {
    localStorage.setItem('theme', theme);
  },[theme]) ;

  const toggleTheme = ()=> {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };
  const movies = MOVIES.filter((movie) =>
    movie.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  ) ;
  return (
    <div className={`app ${theme === 'dark' ? 'app--dark' : 'app--light'}`}>
      <header className="header">
        <img src="/Netflix-logo.png" alt="Netflix" className="header__logo" />
        <div className="header__actions">
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Поиск фильма..."
            className="header__search"
          />
          <button className="header__theme-button" onClick={toggleTheme}>
          {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          </button>
        </div>
      </header>
      <main className="main">
        <h1 className="main__title">Фильмы</h1>

        {movies.length >0 ? (
          <div className="movies">
            {movies.map((movie) => (
              <MovieCard
                key={movie.name}
                name={movie.name}
                image={movie.image}
                rating={movie.rating}
                description={movie.description}
              />
            ))}
          </div>
        ) :(
          <p className="empty-message">Фильмы не найдены</p>
        )}
      </main>
    </div>
  );
}


export default App;