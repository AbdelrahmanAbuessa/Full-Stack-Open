const express = require("express");
const app = express();

let persons = [
    {
        id: "1",
        name: "Arto Hellas",
        number: "040-123456",
    },
    {
        id: "2",
        name: "Ada Lovelace",
        number: "39-44-5323523",
    },
    {
        id: "3",
        name: "Dan Abramov",
        number: "12-43-234345",
    },
    {
        id: "4",
        name: "Mary Poppendieck",
        number: "39-23-6423122",
    },
];

app.get(`/api/persons`, (request, response) => {
    response.send(persons);
    console.log("Sent Phone List");
});

app.get(`/info`, (request, response) => {
    const date = new Date();
    const content = `<h1>Phonebook has info for ${persons.length} People</h1>
        <h1>${date}</h1>`;
    response.send(content);
});

function findPerson(id) {
    return persons.find((person) => person.id === id);
}

app.get(`/api/persons/:id`, (req, res) => {
    const person = findPerson(req.params.id);

    if (!person) {
        res.status(404).end();
    } else {
        res.send(person);
    }
});

app.delete("/api/persons/:id", (req, res) => {
    const person = findPerson(req.params.id);

    if (!person) {
        res.status(404).end();
    } else {
        persons = persons.filter((person) => person.id !== req.params.id);
        res.send(`deleted user with id ${req.params.id}`);
    }
});

// IMPORTANTTTTTTTTTTTTTT
app.use(express.json());

app.post("/api/persons", (req, res) => {
    const person = { ...req.body, id: Math.floor(Math.random() * 999999999) };
    persons.push(person);
    res.send(`Added Person ${req.body.name}`);
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server Running on PORT:${PORT}`);
});
