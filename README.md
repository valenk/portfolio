# portfolio

My personal site. It's mostly a content driven portfolio (experience,
projects, homelab), and then there's the wall: a page where anyone can draw a
little note and stick it up, and it stays there. That last bit is the only
reason this repo has a backend at all.

React + TypeScript + Vite for the site, a small Spring Boot + SQLite service for
the wall, and nginx in front tying them together.

## how it fits together

Three pieces:

- **`web/`** is the Vite app, an npm workspace. All the content I actually edit
  lives as typed data in `web/src/lib` (no CMS, I just push commits). Routing is
  a tiny hand rolled client router in `web/src/hooks/useRoute.ts`, so there's no
  framework router.
- **`server/`** is the notes API: Spring Boot (Java 21), with SQLite through
  spring-jdbc and the sqlite-jdbc driver. One table, a handful of endpoints.
- **`shared/`** holds the note types and limits the web side imports, so the
  shape of a note is defined in one place on the frontend.

In production nginx serves the built site and reverse proxies `/api` to the
server, and a Cloudflare Tunnel puts the whole thing online with no ports opened
on the network. In dev there's no nginx: the Vite dev server proxies `/api`
over to the API instead, so the browser still sees a single origin either way.

## running it locally

Install the web deps once from the repo root:

```bash
npm install
```

The site and the API are two processes. Run them in separate terminals:

```bash
cd server && ./gradlew bootRun   # notes API on :8787, sqlite file in server/data
npm run dev:web                  # vite dev server, proxies /api to the api
```

The Gradle wrapper pulls its own Gradle, so you only need a JDK (21+) installed.
If you're only touching the site you can skip the API, the wall just shows an
empty state until it can reach it.

One gotcha: the wall only lets you post **once per visitor**, and locally you're
always the same visitor (`127.0.0.1`), so after one test note you're locked out.
Start the API with that turned off while you're poking at it:

```bash
ONE_PER_IP=false ./gradlew bootRun
```

## the wall

Endpoints, all under `/api`:

- `GET /api/notes` gives back the notes, newest first, paged with a `before`
  cursor and a `limit`. The page fetches all of them and piles them on the board.
- `POST /api/notes` takes `{ author?, color, strokes }`. Everything is validated
  and bounded before it touches the database (colours from a fixed list, capped
  stroke and point counts, control characters stripped from the name).
- `GET /api/me` says whether you've already signed, so the page can hide the
  pad up front instead of letting you draw and then bouncing you.

The drawing is stored as vector strokes (JSON), not an image, so a note is tiny,
stays crisp at any size, and can be replayed and restyled later.

**One note per visitor** is best effort by IP: the server keeps a salted hash of
your IP (never the raw address) and rejects a second post from it. Behind the
Cloudflare Tunnel it reads the real visitor IP from `cf-connecting-ip`. It's not
watertight though, shared or rotating IPs get through. Doing it properly would
mean adding login, which I haven't.

### where `ONE_PER_IP` goes

It's an env var the API reads:

- **locally**, set it inline when you start the API (`ONE_PER_IP=false ./gradlew
  bootRun`) so you can keep posting test notes.
- **in production**, it comes from `.env` (Compose passes it through, see
  `.env.example`). Leave it `true`, or unset, to keep one note per person.

## environment

Copy `.env.example` to `.env` and fill it in. Compose reads it at deploy time.

| var            | what it is                                                        |
| -------------- | ----------------------------------------------------------------- |
| `TUNNEL_TOKEN` | Cloudflare Tunnel token, from Zero Trust > Networks > Tunnels      |
| `IP_SALT`      | random string to salt the hashed IP, `openssl rand -hex 16`       |
| `ONE_PER_IP`   | `true` (default) for one note per visitor, `false` to allow more  |

## build

```bash
npm run build     # type checks and builds the web app into web/dist
```

The API is built inside its Docker image by the Gradle wrapper, so there's no
separate build step to run by hand.

## deploy

Docker Compose on my homelab. Three services: nginx serving the static build,
the Spring Boot API on a persistent volume for the SQLite file, and cloudflared
for the tunnel.

```bash
cp .env.example .env   # fill in TUNNEL_TOKEN and IP_SALT at least
./deploy.sh            # pulls, rebuilds, restarts
```

The Dockerfile is multi stage: it builds the site with node, the API jar with
Gradle, then ships one nginx image (the built site) and one JRE image (the API).

## layout

```
web/     the vite app (npm workspace)
  src/lib          typed content: experience, projects, skills, lab notes
  src/components    sections and layout pieces
  src/pages         routed views: home, projects, homelab, wall
  src/index.css     global styles and tokens
server/  the spring boot + sqlite notes api
shared/  note types and limits the web side shares
```
