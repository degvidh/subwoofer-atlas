# Subwoofer Atlas

[Open the 3D subwoofer box and cabinet visualizer](https://degvidh.github.io/subwoofer-atlas/) · [Compare TH18 and FT30](https://degvidh.github.io/subwoofer-atlas/th18-vs-ft30-tapped-horns.html)

An interactive field guide to 30 subwoofer layouts. Rotate two cabinets together, compare their footprints at the same scale, and remove a side or top panel to see how the chambers connect.

![Classic V2 and Type O comparison](preview.png)

## Open the viewer

Download the repository and open `index.html` in a WebGL 2 browser. The viewer works offline. Use **Browse all 30** to search by design or purpose. Select **Compare** and choose a cabinet on each side. **Save visible model** exports the current visible parts as a GLB in metres.

[All designs](gallery.png) · [Twelve additions](new.png)

The collection covers six Classic V2 variants, Type O, C2E, horns, scoops, reflex and sealed boxes, passive radiators, bandpass systems, dipoles, transmission lines and paired drivers. Multiple versions of one enclosure family count separately.

## Technical scope

The HOQS Classic V2 and Type O are simplified studies of published layouts. Other models illustrate acoustic principles. Example dimensions, driver shapes, hardware and folds are unsuitable for CNC, cut lists or SPL estimates. Check driver parameters, excursion and measured performance before choosing a build.

The viewer links to the original references. HOQS design credits and terms remain with their creators. Consult the [Classic V2](https://www.hoqs.com.au/projects/paraflex-type-c-classic-v2) and [Type O](https://www.hoqs.com.au/projects/paraflex-1x18-type-o-subwoofer) plan sheets before reuse. This personal study repository does not grant redistribution rights to those designs. Three.js is included under its [MIT license](THREE-LICENSE.txt).

## Development

Use Node.js 22 or newer and npm. Edit the model generator in `models.mjs`, captions in `data.mjs`, controls in `app.js` and layout in `template.html`.

- `npm ci` installs the pinned dependencies.
- `npm run build` bundles the standalone viewer into `index.html`.
- `npm test` builds and checks the viewer with Chromium. Set `CHROMIUM_PATH` if Chromium is outside /usr/bin/chromium. Set `SNAPSHOTS=1` to update the previews.
- `npm run models` writes closed models to `glb/` and cutaways to `open/`, then reloads them and checks driver counts and closed dimensions.
