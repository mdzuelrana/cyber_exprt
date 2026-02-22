import React, { useState, useEffect } from "react";

function Assignment1() {
  const [experts, setExperts] = useState([]);
  const [selectedList, setSelectedList] = useState([]);

  
  useEffect(() => {
    fetch("/experts.json")
      .then((res) => res.json())
      .then((data) => setExperts(data))
      .catch((error) => console.error("Error loading data:", error));
  }, []);

  const handleAddToList = (person) => {
    if (!selectedList.find((item) => item.id === person.id)) {
      setSelectedList([...selectedList, person]);
    }
  };

  
  const totalSalary = selectedList.reduce(
    (total, expert) => total + expert.salary,
    0
  );

  return (
    <div className="min-h-screen p-6">
      
      
      <div className="m-2 bg-gray-100 shadow-lg rounded p-6 text-center">
        <h1 className="font-semibold text-2xl">
          Make a Cyber Security Team
        </h1>
        <p className="text-gray-600">
          Our server is under attack so we need to hire a special cyber security team
        </p>
        <h2 className="font-bold text-2xl mt-2">
          Total Budget: $10,000,000
        </h2>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 mt-6">

        
        <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-6">
          {experts.map((person) => (
            <div
              key={person.id}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition"
            >
              <img
                src={person.img}
                alt={person.name}
                className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
              />
              <h3 className="font-semibold text-lg">{person.name}</h3>
              <p className="text-gray-500 text-sm">{person.designation}</p>
              <p className="text-sm mt-2 font-medium">
                Salary: ${person.salary}
              </p>

              <button
                onClick={() => handleAddToList(person)}
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Add to List
              </button>
            </div>
          ))}
        </div>

        
        <div className="lg:w-1/4 bg-white rounded-xl shadow-md p-6 h-fit sticky top-6">
          <h2 className="text-xl font-bold mb-4">
            Selected ({selectedList.length})
          </h2>

          <h3 className="text-lg font-semibold mb-4">
            Total Salary: ${totalSalary.toFixed(2)}
          </h3>

          {selectedList.length === 0 ? (
            <p className="text-gray-400 text-sm">No experts added yet.</p>
          ) : (
            selectedList.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 mb-3 bg-gray-50 p-2 rounded-lg"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="text-sm font-medium">
                  {item.name}
                </span>
              </div>
            ))
          )}

          <button className="w-full mt-4 px-3 py-2 bg-green-500 rounded-lg shadow text-white hover:bg-green-600 transition">
            Confirm
          </button>
        </div>

      </div>
    </div>
  );
}

export default Assignment1;