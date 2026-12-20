# Frontend refactoring report

## Executive summary

The authoritative baseline was the local portfolio at commit `6bff21a`, including the unpushed References redesign. The working tree was clean and main was one commit ahead of origin/main. The refactor preserves the portfolio's content, ordering, public assets, URLs, themes, interactions, and static export. Implementation proceeded through validated local commits. The production dependency versions and GitHub Pages workflow remain unchanged.

## Architectural changes

The original code concentrated four sections in Sections.jsx, stored all content in one data module, parsed delimiter-separated technology strings during rendering, used positional project records, and kept the entire CSS cascade in one file. Link semantics and several card, icon, and metadata patterns were repeated.

The resulting architecture separates layout, UI primitives, shared domain components, and seven section modules. Nine domain data modules were introduced along with navigation and technology registries. Named records replace project, skill, statistic, language, and research metadata tuples. Employment stacks and tags now use canonical technology IDs with explicit display overrides for existing contextual names. Highlighted achievements use structured text segments.

The shared Card, ExternalLink, LabeledLinks, TechnologyList, Icon, BrandIcon, InterfaceIcon, IconText, MetadataList, DateRange, and Section components consolidate repeated rendering. Existing reference link configuration and card composition are preserved. The single active-section hook owns browser listeners and observation. Profile constants, theme handling, metadata, and asset paths share the existing sources of truth. Token extraction and CSS grouping retain the original cascade; the old Sections.jsx, monolithic data file, duplicated card declarations, string parsing, and unused space token were removed.

The detailed structure and responsibilities are described in [architecture.md](architecture.md). The [content guide](content-management.md) covers additions and [testing guide](testing.md) covers validation.

## Content and responsive comparison

The baseline was captured before editing production code, after adding development-only regression tooling. Eighteen final full-page Chrome captures were compared with the original captures. The exact visible text, heading hierarchy, section IDs and ordering, all anchor destinations, accessibility labels, image sources, sprite references, metadata, JSON-LD, and section/header/footer bounding boxes matched at every viewport. No browser console or hydration errors, duplicate IDs, horizontal overflow, or axe violations were detected.

| Viewport | Light differing pixels (%) | Dark differing pixels (%) | Result |
| -------- | -------------------------: | ------------------------: | ------ |
| 320px    |                          0 |                         0 | Pass   |
| 375px    |                  0.0000484 |                         0 | Pass   |
| 390px    |                          0 |                         0 | Pass   |
| 430px    |                          0 |                         0 | Pass   |
| 768px    |                          0 |                         0 | Pass   |
| 1024px   |                          0 |                         0 | Pass   |
| 1280px   |                  0.0000170 |                 0.0000170 | Pass   |
| 1440px   |                          0 |                         0 | Pass   |
| 1920px   |                          0 |                         0 | Pass   |

Fifteen captures were pixel-identical. Three captures contained isolated raster differences. Inspection of the coordinates and enlarged regions identified three pixels at rounded project screenshot edges at 375px light, and two pixels on the Profile globe outline at 1280px in each theme. The section dimensions, assets, icon geometry, and content were identical. These differences are consistent with negligible rasterization variance and remain far below the 0.1% diagnostic threshold.

Local artifacts are in the ignored `.regression/baseline/` and `.regression/current/` directories. Both store full-page captures for every width and theme, individual section crops, structured snapshots, and comparison reports. Representative desktop files are `light-1440.png` and `dark-1440.png`; mobile files include `light-390.png` and `dark-390.png`. No screenshot collections or generated site outputs are committed.

## Functional validation

- Clean npm ci installation, formatting check, icon validation (115 displayed labels and 152 registry entries), data validation (4 jobs, 5 featured projects, 5 research entries, 4 references, 7 sections), and Next.js production build passed.
- Interaction checks passed at 320, 390, 768, and 1440px: header navigation, direct anchors, active section synchronization, keyboard focus and skip link, sticky header, theme toggle, theme persistence, and PDF download. Desktop smooth scrolling and scroll snap computation were verified with motion enabled.
- All four reference cards and approved links retained their baseline order. No private reference email was found in the rendered references or static output. PDFKit extracted 1,749 text characters from the existing one-page PDF and found zero email addresses. The original PDF and both exported downloads are byte-identical.
- All local public paths and favicon references resolve. The comparison verified 35 exported asset and sitemap hashes. Git confirms all public assets, licenses, the deployment workflow, and the Next.js configuration are unchanged.
- A nonempty BASE_PATH build for /portfolio-preview passed data validation and was served under that prefix. Browser content, image and icon paths, active anchor navigation, PDF downloads, robots, and sitemap were checked there. The final root build was rebuilt and is served locally at http://localhost:3000/.

## Performance

Lighthouse used the same installed Chrome environment, desktop preset, and quiet local static server for the baseline and final measurements. No browser regression tests ran concurrently during these measurements.

| Metric                        | Baseline |   Final |
| ----------------------------- | -------: | ------: |
| Performance                   |      100 |     100 |
| Accessibility                 |      100 |     100 |
| Best Practices                |      100 |     100 |
| SEO                           |      100 |     100 |
| First Contentful Paint        |    0.3 s |   0.3 s |
| Largest Contentful Paint      |    0.8 s |   0.8 s |
| Total Blocking Time           |     0 ms |   10 ms |
| Cumulative Layout Shift       |        0 |       0 |
| Raw exported JavaScript bytes |  931,164 | 932,004 |
| Raw exported CSS bytes        |   17,433 |  18,458 |

Raw JavaScript grew by 840 bytes (0.09%) and raw CSS by 1,025 bytes (5.88%). The added CSS variables and shared component structure incurred a small raw output increase; all measured Lighthouse categories retained the same score. These are local measurements rather than a guarantee of performance for every device or network. Detailed Lighthouse JSON is in the ignored regression directory.

## Commit history

Each production increment passed the icon checks, production build, and quick visual/content comparison before commitment. The original baseline commit was preserved.

| Commit  | Scope      | Description                                              | Validation                                   |
| ------- | ---------- | -------------------------------------------------------- | -------------------------------------------- |
| 5c76c8c | test       | Establish visual and content baseline                    | 18 baseline captures, build, axe             |
| 9021b0f | styles     | Design tokens and ordered CSS modules                    | Build, icons, quick comparison               |
| 30e41ae | data       | Domain content modules                                   | Build, icons, quick comparison               |
| cfd24ad | data       | Canonical technologies, named records, shared lists      | Build, registry assertions, quick comparison |
| bc3cf74 | links      | External link semantics and interface icons              | Build, icons, quick comparison               |
| 1ee6c93 | ui         | Shared card, metadata and date primitives                | Build, icons, quick comparison               |
| 51572c1 | layout     | Section composition and centralized navigation           | Build, icons, quick comparison               |
| 095409e | seo        | Shared metadata, profile, asset and theme logic          | Build, icons, quick comparison               |
| 3f0a65e | components | Organize UI, shared, layout and section responsibilities | Build, icons, quick comparison               |
| 02d91b8 | test       | Validate data, navigation, themes and privacy            | Data, interaction, formatting tests          |

The final documentation commit records this report and the operating guides. No remote branch was modified, no push performed, and no deployment triggered.

## Engineering decisions and limitations

The previous standalone References implementation already had a consistent card and footer structure. It was reused through the shared UI foundation. Generic wrappers for every HTML element, a new state management layer, additional runtime libraries, and artificial grid abstractions would add indirection to the small codebase. Legacy global CSS selectors and intentionally ordered responsive or print overrides remain where moving them would risk visual changes. The public sprites and assets were retained because they serve existing references, fallbacks, attribution, or public URLs.

The repository has no standalone lint script or TypeScript project. The available formatting checks, tests, build checks, and automated accessibility scans were executed. Manual assistive-technology testing and additional browser engines were outside the automated Chrome checks. The portfolio's external professional information and links were preserved as supplied rather than reinterpreted during the structural refactor. The FinTorch attribution note remains in the data and repository instructions. The existing local static server is available for manual review.
