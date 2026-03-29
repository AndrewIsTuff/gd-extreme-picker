let levels = [];

// Load levels (MAKE SURE you're using Live Server)
fetch("levels.json")
  .then(res => res.json())
  .then(data => {
    levels = data;
  });

const difficultyRank = {
  entry: 1,
  mid: 2,
  top: 3
};

  // Scoring system (primary skill weighted higher)
function scoreLevel(level, userPrefs) {
  let score = 0;

  if (level.difficulty === userPrefs.difficulty) score += 2;

  level.skills.forEach(skill => {
    if (skill === userPrefs.skills[0]) score += 2; // primary
    else if (skill === userPrefs.skills[1]) score += 1; // secondary
  });

  level.style.forEach(style => {
    if (userPrefs.style.includes(style)) score += 1;
  });

  if (level.length === userPrefs.length) score += 1;
  if (level.learning === userPrefs.learning) score += 1;

  return score;
}

// Get top 3 matches
function findBestLevels(levels, userPrefs) {
  return levels
    .filter(level => 
      difficultyRank[level.difficulty] >= difficultyRank[userPrefs.difficulty]
    )
    .map(level => ({
      ...level,
      score: scoreLevel(level, userPrefs)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

// Main function
function getResult() {
  if (levels.length === 0) {
    alert("Levels not loaded yet!");
    return;
  }

  const skill1 = document.getElementById("skill1").value;
  const skill2 = document.getElementById("skill2").value;

  if (skill1 === skill2) {
    alert("Pick two different skills!");
    return;
  }

  const prefs = {
    skills: [skill1, skill2],
    difficulty: document.getElementById("difficulty").value,
    style: ["hell"],
    length: "medium",
    learning: "consistent"
  };

  const bestLevels = findBestLevels(levels, prefs);

  let output = "<h2>Top Matches</h2>";

  bestLevels.forEach((level, index) => {
    output += `
      <div class="card">
        <h3>#${index + 1} - ${level.name}</h3>
        <p>Difficulty: ${level.difficulty}</p>
        <p>Skills: ${level.skills.join(", ")}</p>
        <p>Score: ${level.score}</p>
      </div>
    `;
  });

  document.getElementById("result").innerHTML = output;
}