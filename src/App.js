import React, { useState, useEffect } from "react";
import "./App.css";

import LatestContent from "./components/LatestContent";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  return (
    <div className="page">

      <div className="header">
        <h1>Latest at eGov</h1>
        <p>Articles, Whitepapers, Case Studies & More</p>
      </div>

      <LatestContent
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        loading={loading}
      />

    </div>
  );
}

export default App;
