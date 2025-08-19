import express from "express";
import data from "./data/mock.json" with { type: "json" };

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));
app.use("/images", express.static("images"));

// parse requests of content-type - application/json
app.use(express.json()); // express.json, express.urlencoded // Built-In Middleware
// parse requests of content-type - application/x-www-form-urlencoded
// app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  // res.send("This is the root endpoint!"); .json() .download() .redirect()
  res.json(data || { message: "No data available" });
});

app.get("/class/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const student = data.filter((student) => student.id === studentId);
  res.send(student);
});

app.get("/next", (req, res, next) => {
  // The response will be sent by the next middleware
  next();
}, (req, res) => {
  res.json({ message: "This is the next endpoint!" });
});

//Custom Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something is broken!')
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}!`);
});
