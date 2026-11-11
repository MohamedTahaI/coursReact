// "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=0&longitude=0"

import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import styles from "./Form.module.css";
import Button from "./Button";
import BackButton from "./BackButton";
import { useUrlPosition } from "../hooks/useUrlPosition";
import { getFlagUrl } from "../utils/flags";
import Message from "./Message";
import Spinner from "./Spinner";
import { useNavigate } from "react-router-dom";
import { useCities } from "../context/CitiesContext";

export function convertToEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}
const BASE_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";

function Form() {
  const { creatNewCity, isLoading: isLoadingCityAdd } = useCities();
  const navigate = useNavigate();
  const [lat, lng] = useUrlPosition();
  const [isLoading, setIsLoading] = useState(false);
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");
  const [errorGeo, setErrorGeo] = useState("");
  const [emoji, setEmoji] = useState("");

  useEffect(
    function () {
      async function fetchCity() {
        try {
          setIsLoading(true);
          setErrorGeo("");
          const res = await fetch(
            `${BASE_URL}?latitude=${lat}&longitude=${lng}`,
          );
          const data = await res.json();
          console.log(data);
          console.log(data.countryCode);
          if (!data.countryCode) {
            throw new Error(
              "That doesn't seem to be a city. Click somewhere else 😉",
            );
          }
          setCityName(data.city || data.locality || "");
          setCountry(data.countryName || "");
          setEmoji(convertToEmoji(data.countryCode));
        } catch (err) {
          setErrorGeo(err.message);
        } finally {
          setIsLoading(false);
        }
      }
      fetchCity();
    },
    [lat, lng],
  );

  async function handleSubmit(e) {
    e.preventDefault();
    if (!cityName || !country || !date) return;

    console.log("test");

    const newCity = {
      cityName,
      country,
      emoji,
      date,
      notes,
      position: { lat, lng },
    };
    console.log("New city to be created:", newCity);
    await creatNewCity(newCity);
    navigate(`/app/cities`);
  }

  if (isLoading) return <Spinner />;
  if (errorGeo) return <Message message={errorGeo} />;
  if (!lat && !lng)
    return (
      <Message message="Click somewhere on the map to get the city data" />
    );

  return (
    <form
      className={`${styles.form} ${isLoadingCityAdd ? styles["form--loading"] : ""}`}
      onSubmit={handleSubmit}
    >
      <div className={styles.row}>
        <label htmlFor="cityName">City name</label>
        <input
          id="cityName"
          onChange={(e) => setCityName(e.target.value)}
          value={cityName}
        />
        {emoji && (
          <img
            className={styles.flag}
            src={getFlagUrl(emoji)}
            alt="Country flag"
            style={{ width: "3.2rem", height: "2rem", marginTop: "1.2rem" }}
          />
        )}
      </div>

      <div className={styles.row}>
        <label htmlFor="date">When did you go to {cityName}?</label>
        {/* <input
          id="date"
          onChange={(e) => setDate(e.target.value)}
          value={date}
        /> */}
        <DatePicker onChange={(date) => setDate(date)} selected={date} />
      </div>

      <div className={styles.row}>
        <label htmlFor="notes">Notes about your trip to {cityName}</label>
        <textarea
          id="notes"
          onChange={(e) => setNotes(e.target.value)}
          value={notes}
        />
      </div>

      <div className={styles.buttons}>
        <Button type="primary">Add</Button>
        <BackButton />
      </div>
    </form>
  );
}

export default Form;
