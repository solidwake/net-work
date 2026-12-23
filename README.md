# net-work

A browser app for practicing the job of a network administrator at Tarrowick, a fictional company with 1,200 users.

**Status:** early setup. The page shows the company directory. There are no tickets to solve yet.

## Run it

You need [Node.js](https://nodejs.org) 22 or later. There is nothing else to install.

```
npm start
```

Open <http://localhost:4173>. Press `Control` + `C` in the terminal to stop.

## Test it

```
npm test
```

## Where things are

| Path | Contents |
| --- | --- |
| `index.html` | The page the browser opens |
| `src/ui/` | What you see: styles and screen code |
| `data/company/` | Facts about Tarrowick |
| `tests/` | Automated checks |
| `tools/serve.js` | The local web server behind `npm start` |

## License

[MIT](LICENSE)
