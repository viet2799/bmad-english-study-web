# VocabQuest Reference Flow

Reference source:
- Live app: `https://vocab-quest-one.vercel.app/`
- Built bundle snapshot: [vocabquest-reference.js](/Users/vietphenikaax/Documents/code/bmad-app-study-english/docs/vocabquest-reference.js)

## Confirmed Routes

- `/`
- `/category/:id`
- `/game/quiz?category=<id|all>`
- `/game/memory?category=<id|all>`
- `/game/drag?category=<id|all>`
- `/game/shoot?category=<id|all>`
- `/game/race?category=<id|all>`
- `/game/speak?category=<id|all>`

## Global Layout

- Sticky top nav with creator credit, home button behavior, desktop game shortcuts, mobile menu.
- Footer is hidden on `/game/*` routes and shown on landing/category routes.
- Progress is stored in `localStorage` under `vocabquest_progress`.

## Landing Page `/`

- Hero with floating decorative emojis.
- 3 progress stats:
  - `Total Score`
  - `Words Learned`
  - `Games Played`
- `Choose a Game` grid:
  - Quiz
  - Memory
  - Drag
  - Shoot
  - Race
  - Speak
- `Choose a Topic` grid:
  - Fruits
  - Animals
  - Colors
  - School
  - Transport
  - Family
- `Mixed Challenge` section linking to each game with `category=all`.

## Category Page `/category/:id`

- Header with back button, topic title, word count.
- Toggle between:
  - `grid`
  - `flashcard`
- `grid` mode:
  - paginated word cards
  - 10 items per page
  - Prev / page indicator / Next controls
- `flashcard` mode:
  - single-card study
  - Prev / Random / Next controls
- Bottom action panel:
  - links to all six games, scoped to current category

## Game Flows

### Quiz
- route: `/game/quiz`
- supports 3 quiz modes:
  - emoji to word
  - word to emoji
  - word to meaning
- flow:
  - mode select
  - 10 questions
  - result summary with replay/change mode

### Memory
- route: `/game/memory`
- flow:
  - idle screen
  - start game
  - match emoji and word pairs
  - win screen with score and moves

### Drag
- route: `/game/drag`
- flow:
  - drag or tap-select word
  - drop onto matching emoji
  - progress bar
  - completion screen

### Shoot
- route: `/game/shoot`
- flow:
  - start screen
  - flying emoji targets
  - lives system
  - game over / replay

### Race
- route: `/game/race`
- flow:
  - separate full game route exists in bundle
  - category-aware
  - arcade-style lane/steering loop

### Speak
- route: `/game/speak`
- flow:
  - microphone trigger
  - speech recognition check
  - pronunciation feedback
  - streak bonus and next word loop

## Reference Data Model

- Categories in original app:
  - `fruits`
  - `animals`
  - `colors`
  - `school`
  - `transport`
  - `family`
- Game links are represented as route objects, not inline modal states.

## Structural Notes For Our Clone

- Frontend should mirror route boundaries from the reference app:
  - landing
  - category study
  - dedicated per-game pages
- Shared progress/state should be centralized instead of duplicated per page.
- `Choose a Game` should navigate to real route-level experiences, not just switch a local panel.
