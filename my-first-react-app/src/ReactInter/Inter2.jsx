import { useEffect, useState } from "react";

function Inter2() {
  const [countries, setCountries] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      const response = await fetch(
        "https://countriesnow.space/api/v0.1/countries/population/cities"
      );

      const result = await response.json();

      if (!result.error) {
        // Remove duplicate countries
        const uniqueCountries = [];
        const seen = new Set();

        result.data.forEach((item) => {
          if (!seen.has(item.country)) {
            seen.add(item.country);

            uniqueCountries.push({
              name: item.country,
              city: item.city,
              population:
                item.populationCounts.length > 0
                  ? item.populationCounts[
                      item.populationCounts.length - 1
                    ].value
                  : "N/A",
            });
          }
        });

        setCountries(uniqueCountries);
      } else {
        setError("Failed to fetch countries");
      }
    } catch (err) {
      setError("Failed to fetch countries");
    } finally {
      setLoading(false);
    }
  };

  const nextCountry = () => {
    setCurrentIndex((prev) => (prev + 1) % countries.length);
  };

  const previousCountry = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? countries.length - 1 : prev - 1
    );
  };

  const deleteCountry = () => {
    const updated = countries.filter(
      (_, index) => index !== currentIndex
    );

    setCountries(updated);

    if (updated.length > 0) {
      setCurrentIndex(currentIndex % updated.length);
    } else {
      setCurrentIndex(0);
    }
  };

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  if (countries.length === 0)
    return <h2>No Countries Available</h2>;

  const country = countries[currentIndex];

  return (
    <div className="container">
      <h2>Inter 2 - Country Explorer</h2>

      <div className="card">
        <h3>{country.name}</h3>

        <p>
          <strong>Capital City:</strong> {country.city}
        </p>

        <p>
          <strong>Population:</strong>{" "}
          {country.population.toLocaleString()}
        </p>
      </div>

      <button onClick={previousCountry}>Previous</button>

      <button onClick={nextCountry}>Next</button>

      <button className="delete" onClick={deleteCountry}>
        Delete
      </button>
    </div>
  );
}

export default Inter2;