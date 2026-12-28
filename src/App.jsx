import { useState } from "react";
import Header from "./components/Header";
import SeriesList from "./components/SeriesList";
import { platform, series } from "./data/series";

function App() {
  const [savedSeries, setSavedSeries] = useState([]);
  const [onlyRunning, setOnlyRunning] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);

  let visible = onlyRunning ? series.filter((s) => !s.ended) : series;

  if (sortByYear) {
    visible = [...visible].sort((a, b) => a.startYear - b.startYear);
  }

  const toggleSaved = (id) => {
    setSavedSeries(prev =>
      prev.includes(id)
        ? prev.filter(savedId => savedId !== id)
        : [...prev, id]
    );
  };

  return (
    <>
      <Header
        platform={platform}
        count={series.length}
        savedCount={savedSeries.length}
      />

      <main className="page">
        <div className="toolbar">
          <button
            className={onlyRunning ? "btn btn--active" : "btn"}
            onClick={() => setOnlyRunning(!onlyRunning)}
          >
            רק סדרות משודרות
          </button>

          <button
            className={sortByYear ? "btn btn--active" : "btn"}
            onClick={() => setSortByYear(!sortByYear)}
          >
            מיון לפי שנה
          </button>
        </div>

        <h2 className="page__title">הסדרות ({visible.length})</h2>

        <SeriesList
          series={visible}
          savedSeries={savedSeries}
          toggleSaved={toggleSaved}
        />
      </main>
    </>
  );
}

export default App;