<p align="center"><img src="icons/CaseWalk-1024.png" width="94" height="94" alt=""></p>

<h1 align="center">CaseWalk</h1>

<p align="center">Walk through twelve historic homes in 3D. Follow a guided route, jump to a room on the floor plan, or explore at your own pace.</p>

<p align="center"><a href="https://red-sea-00c750910.3.azurestaticapps.net/"><strong>Explore CaseWalk</strong></a></p>

| The Petersen House | The Jesse James Home | The Borden House |
| :--- | :--- | :--- |
| ![Illustrated brick façade of the Petersen House](dist/gallery/petersen-760.webp) | ![Illustrated exterior of the Jesse James Home](dist/gallery/james-760.webp) | ![Illustrated front of the Borden House](dist/gallery/borden-760.webp) |
| Washington, D.C. · 1865<br>Main floor · 4 stops | St. Joseph, Missouri · 1882<br>Main floor · 4 stops | Fall River, Massachusetts · 1892<br>2 levels · 5 stops |
| **The Moore House** | **The Lindbergh House** | **Bonnie and Clyde’s Hideout** |
| ![Illustrated porch of the Moore House](dist/gallery/moore-760.webp) | ![Illustrated front of the Lindbergh House at dusk](dist/gallery/lindbergh-760.webp) | ![Illustrated stone garage apartment in Joplin at dusk](dist/gallery/joplin-760.webp) |
| Villisca, Iowa · 1912<br>2 levels · 5 stops | Hopewell, New Jersey · 1932<br>2 levels · 6 stops | Joplin, Missouri · 1933<br>2 levels · 9 stops |
| **The Sheppard House** | **The Evers House** | **The Paine House** |
| ![Illustrated front of the Sheppard House on a summer evening](dist/gallery/sheppard-760.webp) | ![Illustrated front of the Evers House at dusk](dist/gallery/evers-760.webp) | ![Illustrated front of the Paine House at sunset](dist/gallery/paine-760.webp) |
| Bay Village, Ohio · 1954<br>2 levels · 6 stops | Jackson, Mississippi · 1963<br>Main floor · 7 stops | Irving, Texas · 1963<br>Main floor · 6 stops |
| **The O.J. Simpson House** | **Fox Hollow Farm** | **The Ramsey House** |
| ![Illustrated front of the O.J. Simpson House at dusk](dist/gallery/simpson-760.webp) | ![Illustrated exterior of Fox Hollow Farm](dist/gallery/fox-760.webp) | ![Illustrated front of the Ramsey House in winter](dist/gallery/ramsey-760.webp) |
| Los Angeles, California · 1994<br>2 levels · 9 stops | Westfield, Indiana · 1996<br>2 levels · 4 stops | Boulder, Colorado · 1996<br>3 levels · 7 stops |

## Take a first walk

Open the [live gallery](https://red-sea-00c750910.3.azurestaticapps.net/) on a phone or desktop. It needs WebGL and JavaScript.

To explore offline, download **CaseWalk.html** and open it in a browser. The single file contains all twelve tours. Only the external references require an internet connection. Some phone file previews disable scripts.

Try **The Ramsey House → Walk to → Ransom note**. Follow the camera from the front walk to the rear staircase. Next, select **Wine cellar** to see how the route changes floors. At any point, stop walking and compare your position with the floor plan.

| Action | Phone | Desktop |
| --- | --- | --- |
| Move | Hold the lower-left joystick or tap the floor | Click the floor, scroll the wheel or use WASD |
| Look around | Drag with your other thumb | Drag the view |
| Take the spiral stairs | Hold forward to follow the curve, pull back to reverse | Use the stair controls or walk onto the stairs |
| Read a note | Tap the book beside the room name | Click the book or a gold marker |
| Go somewhere | Choose **Walk to** or **Floor plan** | Choose **Walk to** or press **M** for the plan |
| Return to the gallery | Tap the CaseWalk logo | Click the CaseWalk logo |

The joystick defaults on for touchscreens. Change **Information → Show joystick** to save a different preference on the device.

## Reading the reconstructions

The 72 guided stops draw on floor plans, witness accounts, photographs and historical records. In each house they run in time order. Every stop has a date and time as exact as its sources allow, and a label for how it is known: **Found here**, **Testified**, **Reported** or **On record**. **Source** opens the reference for a note. Each property's information panel explains how much of the building is included and where the reconstruction relies on estimates.

The covers are AI illustrations. Room dimensions, connections, furnishings and marker positions are approximate. A guided route demonstrates how the modeled rooms connect. It cannot establish anyone's actual movements. Some properties are private residences. Please respect the people who live there.

## Run the web version locally

From the directory containing this README, use Node.js 24. No install step is needed.

```sh
npm start
```

Open [the local gallery](http://127.0.0.1:8080/). No build or API key is required. The web version loads each property's 3D assets on demand. Each tour has its own address, such as `/ramsey/`, so a shared link shows that house. The IDs are `petersen`, `james`, `borden`, `moore`, `lindbergh`, `joplin`, `sheppard`, `evers`, `paine`, `simpson`, `fox` and `ramsey`. The portable build uses them with `#house=`.

## Development

The viewer uses JavaScript modules, WebGL, baked lighting and packed meshes. It adjusts rendering resolution while moving and stops drawing at rest.

| Change | Start here |
| --- | --- |
| Landing page and covers | `dist/gallery/`, `dist/start.mjs`, `artwork/` |
| Floor plans on the landing page | `build/plans.mjs`, `dist/gallery/preview.mjs` |
| Shared link previews | `dist/index.html`, `build/pages.mjs`, `build/share.mjs` |
| The list of houses and their eras, and each one's rooms, stops, notes and references | `dist/cases.mjs`, `dist/houses/` |
| Guided stops and floor plan | `dist/guide.mjs`, `dist/app.mjs` |
| Movement, doors and stairs | `dist/nav.mjs`, `dist/stick.mjs`, `dist/app.mjs` |
| Rooms, geometry and collision bounds | `dist/models/`, `dist/layout.mjs` |
| Mesh loading and rendering | `dist/mesh.mjs`, `dist/render.mjs`, `dist/models/assemble.mjs` |
| Branding | `icons/`, `artwork/`, `build/branding.cjs` |

Use Node.js 24 to run `npm test`. The included assets are ready for use. The checks exercise 116 openings in both directions, 1,763 ordered routes across 135 viewpoints, 1,536 additional starting positions, sight lines from every room, joystick and look input, note placement and the packaged assets. They complement hands-on testing on real phones.

After editing the source, run `npm run offline` followed by `npm test`. The first command copies `dist/index.html` to a page for each tour and rebuilds **CaseWalk.html**. Commit both with the source.

The site's address appears in the tags at the top of `dist/index.html`. If it moves, change it there and run `npm run offline` again.

A push to `main` runs the tests, then publishes only **dist/** to Azure Static Web Apps.

### Regenerate assets

Run `npm install` for the optional artwork and lighting tools. **npm run assets** regenerates covers, icons and link preview images. **node build/art.cjs** rebuilds material and foliage textures.

For geometry changes, keep the visible mesh and collision bounds aligned. Register new openings with the clearance tests. The sight-line test reports any gap in a wall and any exterior surface left inside a room. Rebuild the affected property in Linux or WSL with a C++17 compiler and OpenMP. Substitute the appropriate property ID for `ramsey`.

```sh
node build/bake.cjs ramsey
node build/pack.mjs ramsey
node build/plans.mjs
npm run offline
npm test
```

The light baker writes temporary files under `build/tmp-*`. Leave those files out of commits. The plans script redraws the landing page's floor plans from the packed models, and the tests fail if they no longer match.

---

Built by [Andrew Herrick](https://andrewherrick.com/) at [Domicile Cloud Solutions](https://domicilecloud.solutions/).
