# Inside the arcade

**Play** opens the creator’s game. **Watch** opens its Tripo clip, where you can see the original work and find similar projects. The creator’s name links to the source post. Some games need a keyboard, a powerful GPU, an account or a particular browser.

## Suggest a game

[Submit the original post and playable link on Tripo](https://www.tripo3d.ai/3d-ai-slop?submit=1&utm_source=github&utm_medium=referral&utm_campaign=awesome-astra-6-3-games). Please credit the creator and include the model they used. Each catalog is generated, so manual edits to the lists will be replaced.

## Fix a link or credit

[Open an issue](https://github.com/TripoGrowthLab/awesome-astra-6-3-games/issues/new) with the game title, its Tripo page and what went wrong. For private removal requests, contact support@tripo3d.ai. Games, footage, artwork and names belong to their respective owners. This independent directory links to third-party sites. It does not distribute game files or grant rights to reuse them.

## Selection and updates

The [daily workflow](https://github.com/TripoGrowthLab/awesome-astra-6-3-games/actions/workflows/daily.yml) checks Tripo’s 3D AI Slop Gallery at 01:17 UTC. It selects published GPT-6.3 Astra games marked playable on desktop with a checked clip and a launch link. It excludes social posts, downloads, known broken destinations and duplicate URLs. The playable flag comes from Tripo. It cannot guarantee that a third-party site still works. Genres are inferred from titles and descriptions. Titles use the gallery translation first. Where it is missing, the list uses a matching editorial translation or the original title. Editorial translations may add a short description of play.

Run the offline tests with Node.js 24 and `node --test scripts/catalog.test.mjs`. Maintainers can run `node scripts/sync.mjs` with CMS_API_KEY in the environment. Only the main branch workflow reads the repository secret. A failed or incomplete fetch leaves the published catalog unchanged.
