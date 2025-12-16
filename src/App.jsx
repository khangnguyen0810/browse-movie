import { useEffect, useState } from "react";
import { useDebounce } from "react-use";
import { test } from "./appwrite.js";

import Search from "./components/Search.jsx";
import Spinner from "./components/Spinner.jsx";
import MovieCard from "./components/MovieCard.jsx";

const BEARER_TOKEN = import.meta.env.VITE_TMDB_BEARER_TOKEN;

const BASE_API_URL = "https://api.themoviedb.org/3";

const App = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [movieList, setMovieList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")

    // Use for optimizing search function but unnecessary for now because already have enter key to trigger
    // useDebounce(() => setDebouncedSearchTerm(searchTerm), 200, [searchTerm]);

    const GET_MOVIES = {
        method: "GET",
        headers: {
            Authorization: `Bearer ${BEARER_TOKEN}`,
            "Content-Type": "application/json",
        },
    };

    test();

    const fetchMovies = async (query = "") => { 
        setIsLoading(true);
        setErrorMessage("");

        try {
            const endpoint = query
                ? `${BASE_API_URL}/search/movie?query=${encodeURIComponent(query)}`
                : `${BASE_API_URL}/discover/movie?sort_by=popularity.desc`;

            const response = await fetch(`${endpoint}`, GET_MOVIES);

            if (!response.ok) {
                throw new Error("Failed to fetch movies");
            }

            const data = await response.json();

            if (data.Response === "False") {
                setErrorMessage(data.Error || "Failed to fetch movies");
                setMovieList([]);
                return;
            }
            setMovieList(data.results || []);
        } catch (error) {
            console.log(`Error fetching movies: ${error}`);
            setErrorMessage("Error fetching movies, please try again later!");
        } finally {
            setIsLoading(false);
        }
    };


    useEffect(() => {
        fetchMovies(searchTerm);
    }, [searchTerm]);

    return (
        <main>
            <div className="pattern" />
            <div className="wrapper">
                <header>
                    <img src="./hero.png" />
                    <h1>
                        Find <span className="text-gradient">Movies</span>{" "}
                        You'll Enjoy Without The Hassle
                    </h1>
                </header>
                <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <section className="all-movies">
                    <h2 className="mt-[40px]">All Movies</h2>

                    {isLoading ? (
                        <div className="flex justify-center items-center py-10">
                            <Spinner />
                        </div>
                    ) : errorMessage ? (
                        <p className="text-red-500">{errorMessage}</p>
                    ) : (
                        <>
                            <ul>
                                {movieList.map((movie) => (
                                    <MovieCard movie={movie} key={movie.id} />
                                ))}
                            </ul>
                        </>
                    )}
                </section>
            </div>
        </main>
    );
}

export default App;