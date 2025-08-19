import './App.css';
import { useState } from 'react';

function App() {
  const [city, setCity] = useState('');
  const [wDetails, setWdetails] = useState();

  const getData = (event) => {
    event.preventDefault();
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=751d66e130befad396405dc13796a57c&units=metric`)
      .then((res) => res.json())
      .then((finalres) => {
        if (finalres.cod === "404") {
          setWdetails(undefined);
        } else {
          setWdetails(finalres);
        }
      });
    setCity('');
  };

  return (
    <>
      <div className="bg-image">
        <div className="weather-box">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1163/1163624.png"
            alt="Weather App Icon"
            style={{ width: '80px', borderRadius: '15px', marginBottom: '20px' }}
          />

          <h1>Enter your city below and check the weather now</h1>

          <form onSubmit={getData}>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name"
            />
            <button type="submit">Search</button>
          </form>

          {wDetails !== undefined ? (
            <>
              <h3>{wDetails.name}, {wDetails.sys.country}</h3>
              <h2>{wDetails.main.temp} °C</h2>
              <img
                src={`http://openweathermap.org/img/wn/${wDetails.weather[0].icon}@2x.png`}
                alt={wDetails.weather[0].description}
              />
              <p>{wDetails.weather[0].description}</p>
            </>
          ) : (
            <p>No data</p>
          )}
        </div>
      </div>

      {/* Footer with name fixed at bottom */}
      <footer className="footer">
        <p>— Biswajit —</p>
      </footer>
    </>
  );
}

export default App;
