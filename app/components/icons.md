# Local icon sources

`ui/BrandIcon.jsx` maps visible names to files under `public/assets/icons` or to symbol IDs in each category’s `marks.svg`. Bare IDs resolve to the technology sprite. Canonical technology definitions live in `app/data/technologies.js`, and the shared list renders their local assets. Use the adjacent text as the accessible name. For a standalone link, label the link itself.

- [Simple Icons 13.21.0](https://github.com/simple-icons/simple-icons/tree/13.21.0/icons) supplies the monochrome technology and GitHub paths and the LinkedIn mark.
- [Lucide](https://lucide.dev/icons/) supplies the line icons for concepts and categories. See `public/assets/licenses/LICENSE-lucide.txt`.
- [Hugging Face](https://huggingface.co/brand) supplies the full-color SVG.
- The monochrome symbols in the sprite are vector tracings of the foreground marks from [VMware](https://www.vmware.com/vm-favicon-96x96.png), [SeaweedFS](https://www.seaweedfs.com/images/seaweed-logo.png) and [Traefik](https://github.com/traefik/traefik/blob/master/webui/public/icons/favicon-96x96.png).
- Employer marks come from [EOSensing](https://eosensing.com/favicon.svg), [ChatYar](https://chatyar.ir/images/flow/chatyar-logo.webp) and [Behsazan Mellat](https://www.behsazanmellat.ir/storage/2023/07/arm-behsazan2.png).
- Project marks come from the official favicons of [TickEra](https://tickera.xyz/favicon.svg), [GeoMind](https://geomind.team/favicon.svg), [WildfirePath](https://wildfirepath.com/icons/favicon.svg), [EyeShine Alert](https://eyeshinealert.com/icons/favicon.svg) and [MapCanva](https://mapcanva.com/). TickEra uses the same paths in the sprite so the mark follows the selected theme.

Keep SVG view boxes intact. For raster-only sources, use a small lossless WebP with the original proportions.

- Azure uses the monochrome [Devicon](https://github.com/devicons/devicon/blob/master/icons/azure/azure-plain.svg) mark (MIT license). Longhorn uses the official [CNCF Artwork](https://github.com/cncf/artwork/tree/main/projects/longhorn/icon) monochrome mark; the trademark guidance is stored with the asset licenses.
- Coursera uses Simple Icons. Google Cloud reuses the technology symbol. IUST and UC San Diego use Lucide university pictograms because a suitable compact institution mark was not selected.
- PostGIS, Word2Vec and SentencePiece use conceptual map, network and text-splitting symbols respectively. These pictograms are not organization logos.
- `npm run test:icons` checks every displayed skill, technology tag, and mapped asset.

- Valkey and Flannel use glyphs from their [official website repository](https://github.com/valkey-io/valkey-io.github.io/blob/main/static/img/Valkey-logo.svg) and [official Flannel logo directory](https://github.com/flannel-io/flannel/tree/master/logos). Chroma uses the glyph paths from its [official documentation logo](https://github.com/chroma-core/chroma/blob/main/docs/mintlify/images/light-logo.svg), with neutral opacity for the overlapping shapes. Brand marks retain their owners’ trademarks and original proportions.

- Bitget uses the exchange mark from [Web3 Icons](https://github.com/0xa3k5/web3icons/blob/main/raw-svgs/exchanges/mono/bitget.svg), with currentColor and the original 24 × 24 geometry. The collection’s MIT license is included.

- Python persistence modules use Lucide conceptual marks: binary for pickle serialization and archive for shelve storage.

- Oracle Database uses the monochrome Simple Icons Oracle mark. IBM Db2 uses the existing neutral Lucide database pictogram.

- C# uses the [Devicon monochrome C# mark](https://github.com/devicons/devicon/blob/master/icons/csharp/csharp-plain.svg) with currentColor and the original view box. The MIT license is included.

- C++ and CMake use Simple Icons 13.21.0. SDL2 uses the [Devicon monochrome SDL mark](https://github.com/devicons/devicon/blob/master/icons/sdl/sdl-plain.svg) under the included MIT license.
