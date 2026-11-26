const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors());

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

    const check1 = persons.find((p) => p.name === person.name);
    const check2 = persons.find((p) => p.phone === person.phone);
    const check3 = person.name || false;

    if (!check3) {
        res.status(400).send(`Must contain name`);
    } else if (check1) {
        res.status(409).send(`Person with name ${person.name} already exists`);
    } else if (check2) {
        res.status(409).send(
            `Person with number ${person.phone} already exists`,
        );
    } else {
        persons.push(person);
        res.send(`Added Person ${person.name}`);
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
