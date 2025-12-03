import React, { useContext, useEffect, useState } from "react";
import ReactHeart from "../../assets/heart-red.svg";
import HeartImage from "../../assets/heart.svg";
import { FavoriteContext, WeatherContext } from "../../context";

const AddToFavorite = () => {
  const [isFavorite, setIsFavorite] = useState(false);
  const { weatherData } = useContext(WeatherContext);
  const { latitude, longitude, location } = weatherData;
  const { addToFavorites, removeFromFavorites, favorites } =
    useContext(FavoriteContext);

  function handleFavorites() {
    const found = favorites.find((favorite) => favorite.location === location);
    if (found) {
      removeFromFavorites(location);
    } else {
      addToFavorites(latitude, longitude, location);
    }
    setIsFavorite(!isFavorite);
  }

  useEffect(() => {
    const found = favorites.find((favorite) => favorite.location === location);
    if (found) {
      setIsFavorite(true);
    } else {
      setIsFavorite(false);
    }
  }, []);

  return (
    <div className="md:col-span-2">
      <div className="flex items-center justify-end space-x-6">
        <button
          className="text-sm md:text-base inline-flex items-center space-x-2 px-3 py-1.5 rounded-md bg-[#C5C5C54D]"
          onClick={handleFavorites}
        >
          <span>Add to Favourite</span>
          <img
            src={isFavorite ? ReactHeart : HeartImage}
            alt="Add to Favorite"
          />
        </button>
      </div>
    </div>
  );
};

export default AddToFavorite;
