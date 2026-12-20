# Local icon sources

`BrandIcon.jsx` maps visible names to files under `public/assets/icons` or to symbol IDs in each category’s `marks.svg`. Bare IDs resolve to the technology sprite. Use the adjacent text as the accessible name. For a standalone link, label the link itself.

- [Simple Icons 13.21.0](https://github.com/simple-icons/simple-icons/tree/13.21.0/icons) supplies the monochrome technology and GitHub paths and the LinkedIn mark.
- [Lucide](https://lucide.dev/icons/) supplies the line icons for concepts and categories. See `public/assets/licenses/LICENSE-lucide.txt`.
- [Hugging Face](https://huggingface.co/brand) supplies the full-color SVG.
- The monochrome symbols in the sprite are vector tracings of the foreground marks from [VMware](https://www.vmware.com/vm-favicon-96x96.png), [SeaweedFS](https://www.seaweedfs.com/images/seaweed-logo.png) and [Traefik](https://github.com/traefik/traefik/blob/master/webui/public/icons/favicon-96x96.png).
- Employer marks come from [EOSensing](https://eosensing.com/favicon.svg), [ChatYar](https://chatyar.ir/images/flow/chatyar-logo.webp) and [Behsazan Mellat](https://www.behsazanmellat.ir/storage/2023/07/arm-behsazan2.png).
- Project marks come from the official favicons of [TickEra](https://tickera.xyz/favicon.svg), [GeoMind](https://geomind.team/favicon.svg), [WildfirePath](https://wildfirepath.com/icons/favicon.svg), [EyeShine Alert](https://eyeshinealert.com/icons/favicon.svg) and [MapCanva](https://mapcanva.com/). TickEra uses the same paths in the sprite so the mark follows the selected theme.

Keep SVG view boxes intact. For raster-only sources, use a small lossless WebP with the original proportions.
