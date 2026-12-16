# Before Remedial

Hi! I love taking personality quizzes and comparing results with my friends, so I decided to make one of my own for fun. **Before Remedial** is a story-driven quiz inspired by the snacks and toys I associate with Singapore’s mama shops.

[Play Before Remedial](https://before-remedial.vercel.app/) · [Browse the characters](https://before-remedial.vercel.app/characters)

## Two hours before remedial

It’s Friday, the school bell has rung, and your friend wants to go somewhere before class. A quick trip turns into an adventure through Snack World and Toy World. The choices you make along the way match you with one of 16 characters.

## How your result is decided

1. Choose what you’d do as the story unfolds. Your choices determine which scenes you see.
2. The quiz scores your choices across four dimensions.
   - **Social energy** — Social (E) or Reserved (R)
   - **Curiosity** — Adventurous (A) or Grounded (G)
   - **Decision-making** — Logical (L) or Heart-led (H)
   - **Lifestyle** — Structured (S) or Spontaneous (P)
3. Your four-letter code matches a character. The result card shows your traits and recess buddies and can be downloaded as a PNG or shared by link.

## Meet the characters

| Code | Character | Personality |
| --- | --- | --- |
| EGHS | Pola Snack | The dependable friend who checks that everyone’s looked after. |
| RGHS | Biscuit Piring Wafers | Quietly affectionate and always remembers the little things. |
| EAHS | Ice Gem Biscuits | Brings people together and makes an occasion feel special. |
| EGHP | Ice Pop | Easygoing and happy anywhere there’s good company. |
| RGLP | Cup Noodles | Independent, practical, and happy doing things at their own pace. |
| EAHP | Super Ring | Turns a quick outing into an unexpected adventure. |
| RGHP | Jelly Cup | Gentle, laid-back, and a little sentimental about familiar things. |
| RAHS | Eyeglass Chocolate | Imaginative and quietly thoughtful about making others feel special. |
| EGLS | Five Stones | Gets the group organised when everyone’s still deciding. |
| RALS | Marbles | Curious and observant, with a knack for figuring out how things work. |
| EGLP | Pick-up Sticks | Quick on their feet when plans fall apart. |
| RGLS | Country Eraser | Practical, thorough, and usually prepared for what comes next. |
| EALS | Yo-yo | Competitive and determined to get better at whatever catches their interest. |
| EALP | Bubble Balloon | Full of ideas and willing to try the unusual one. |
| RALP | Handheld Water Game | An independent thinker who loves exploring random interests. |
| RAHP | Rainbow Spring | An imaginative daydreamer who finds joy in unexpected places. |

## Development

Use Node.js 22.12+ on the 22.x release line, or a newer supported LTS release.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/). Run `npm run build` to create a production build in `dist/`.

The frontend uses React, React Router, and Vite. The story and answer scores are in [mamaShopAdventure.js](src/data/mamaShopAdventure.js), and the character profiles are in [personalities.js](src/data/personalities.js). The quiz saves progress in the browser so players can continue later.

On Vercel, the [completion endpoint](api/completions.js) validates the ordered answer path, calculates the result on the server, and records one row per completed playthrough in Neon Postgres. Each row contains the answer IDs, result code, completion time, and an ID that prevents repeat submissions from counting twice.

To enable saving in another deployment, create the table using [quiz-completions.sql](db/quiz-completions.sql) and set `DATABASE_URL` as a server-side Vercel environment variable.
