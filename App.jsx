import { useState } from "react";
import { learners } from "./data.js";
import Learner from "./components/Learner.jsx";
function App() {
  const [learnerData] = useState({ learners });
  return (
    <div>
      <h1>Learners</h1>
      //---------------access the learners array inside the statte object-----------------
      {learnerData.learners.map((learner)=>(
        <Learner
          key={learner.name}
          learner={learner}
        />
      ))}
    </div>

  );
}
export default App;