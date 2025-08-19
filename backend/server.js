const express = require("express");
const app = express();
const port = 3001;

const interviewStages = [
  { id: 1, stage: "Online Assessment", status: "Completed" },
  { id: 2, stage: "Technical Round 1", status: "Scheduled" },
  { id: 3, stage: "HR Round", status: "Pending" },
];

app.get("/api/stages", (req, res) => {
  res.json(interviewStages);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
