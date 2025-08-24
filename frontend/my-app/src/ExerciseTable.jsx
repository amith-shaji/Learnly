import React, { useState, useEffect } from "react";
import Papa from "papaparse"; // For parsing CSV files

const ExerciseTable = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filters, setFilters] = useState({
    difficulty: "All",
    learning_stage: "All",
    subject: "All",
  });

  // Load CSV data
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/Info_Content.csv");
      const reader = response.body.getReader();
      const result = await reader.read();
      const decoder = new TextDecoder("utf-8");
      const csv = decoder.decode(result.value);
      const parsedData = Papa.parse(csv, { header: true }).data;
      setData(parsedData);
      setFilteredData(parsedData);
    };

    fetchData();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = data;

    if (filters.difficulty !== "All") {
      filtered = filtered.filter((item) => item.difficulty === filters.difficulty);
    }
    if (filters.learning_stage !== "All") {
      filtered = filtered.filter((item) => item.learning_stage === filters.learning_stage);
    }
    if (filters.subject !== "All") {
      filtered = filtered.filter((item) => item.subject === filters.subject);
    }

    setFilteredData(filtered);
  }, [filters, data]);

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  return (
    <div>
      <h1>Exercise Metadata</h1>
      <div>
        <label>
          Difficulty:
          <select name="difficulty" value={filters.difficulty} onChange={handleFilterChange}>
            <option value="All">All</option>
            <option value="Easy">Easy</option>
            <option value="Normal">Normal</option>
            <option value="Hard">Hard</option>
            <option value="Unset">Unset</option>
          </select>
        </label>
        <label>
          Learning Stage:
          <select name="learning_stage" value={filters.learning_stage} onChange={handleFilterChange}>
            <option value="All">All</option>
            <option value="Elementary">Elementary</option>
            <option value="Junior">Junior</option>
            <option value="Senior">Senior</option>
          </select>
        </label>
        <label>
          Subject:
          <select name="subject" value={filters.subject} onChange={handleFilterChange}>
            <option value="All">All</option>
            <option value="math">Math</option>
          </select>
        </label>
      </div>
      <table>
        <thead>
          <tr>
            <th>UCID</th>
            <th>Content Name</th>
            <th>Difficulty</th>
            <th>Subject</th>
            <th>Learning Stage</th>
            <th>Level 1 ID</th>
            <th>Level 2 ID</th>
            <th>Level 3 ID</th>
            <th>Level 4 ID</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item, index) => (
            <tr key={index}>
              <td>{item.ucid}</td>
              <td>{item.content_pretty_name}</td>
              <td>{item.difficulty}</td>
              <td>{item.subject}</td>
              <td>{item.learning_stage}</td>
              <td>{item.level1_id}</td>
              <td>{item.level2_id}</td>
              <td>{item.level3_id}</td>
              <td>{item.level4_id}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExerciseTable;