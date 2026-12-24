# Mental Health App

Mood log, breathing, grounding and a private journal.

![Preview](preview.webp)

## Features

- One mood a day, with tags for what shaped it
- A 14-day mood chart
- Guided breathing and a five-senses grounding exercise
- A journal

## Run it

You need [Node.js](https://nodejs.org) 22.13 or newer. There are no packages to install.

```
git clone https://github.com/atikurNSU/mental-health-app.git
cd mental-health-app
npm start
```

Then open http://localhost:3009. The app starts with sample data. **Reset demo** at the bottom of the page brings it back.

If you open `index.html` without the server, the app still works but saves in the browser instead of the database.

## Database

The data is saved in a SQLite file, `data/app.db`, which is made the first time you start the app. It is not part of this repository.

- `moods`, `mood_tags`: the mood for each day and its tags
- `journal`: journal entries

The page sends its data to `/api/state` after each change, and the server saves it to these tables in one transaction. `meta` holds a version number, so an old tab cannot overwrite newer data. The app has one shared set of data and no user accounts, and the server only answers on your own computer.

## Files

- `index.html`, `mind.js`: the page, its screens and logic
- `kit.js`, `kit.css`: helpers and base styles
- `server.js`: the web server and API
- `schema.sql`, `db.js`: the tables, and the code that reads and writes them
- `test/`: tests, run with `npm test`

## About

Owner: [atikurNSU](https://github.com/atikurNSU)

**This is not medical advice.** If you are in danger or might hurt yourself in Bangladesh, call 999.

The journal is stored as plain text in the database file on your computer, so anyone who can open that file can read it.

## License

[MIT](LICENSE)
