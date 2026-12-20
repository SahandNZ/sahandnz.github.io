# Frontend architecture

The portfolio uses the Next.js App Router, React Server Components, and a static GitHub Pages export. The page is composed from domain sections. Content is stored in plain JavaScript modules and rendered at build time.

## Module boundaries

```text
app/
  page.jsx, layout.jsx, robots.js, sitemap.js
  assets.js, iconRegistry.js
  components/
    layout/       Header, Section, SectionNavigation, ThemeToggle, Footer
    sections/     Hero, Experience, Projects, Research, Skills, Education, References
    shared/       TechnologyList, SocialLinks
    ui/           BrandIcon, InterfaceIcon, Card, Metadata, Links
  data/           profile, social, navigation, experience, projects, research,
                  skills, technologies, education, certifications, references
  hooks/          useActiveSection
  lib/            metadata, theme
  styles.css      ordered stylesheet entry point
  styles/         tokens, globals, responsive, motion, print, component styles
public/
  assets/         branding, icons, images, licenses
  documents/      source PDF
scripts/          content, icon, visual and interaction validation
```

`page.jsx` owns the section composition order. `data/navigation.js` defines section IDs, titles, header labels, parent navigation, and optional next-section targets. The Section component uses this configuration. The header is the sole client component boundary for scroll tracking and theme interaction. Its server-rendered social links are passed as children. The active-section hook retains one scroll listener, one resize listener, one animation frame scheduler, and one intersection observer, all cleaned up on unmount.

## UI foundation

- **Card** renders the existing linked project card or semantic article shell with a shared surface, border, and radius. Domain layout, screenshot, metadata, and footer rules stay with each section.
- **ExternalLink** centrally applies new-tab semantics, accessible labels, optional trailing arrow, and optional class. LabeledLinks handles ordered labeled destinations. Internal anchors and the CV download retain their native semantics.
- **BrandIcon** resolves a named mark. The underlying Icon renders either a local SVG sprite symbol or an image path. **InterfaceIcon** centralizes arrow, download, and theme marks with their original SVG geometry.
- **TechnologyList** resolves technology IDs and renders the original list markup. Experience, project, research, and skills styles supply their own list classes and icon sizes.
- **IconText**, **MetadataList**, and **DateRange** preserve repeated metadata markup and the existing month/year display.
- **Section** renders the existing heading and contextual anchor. Hero retains the unique H1 hierarchy.

The reference cards retain their shared header/details/footer structure and explicit link ordering. The research card retains its wide dataset layout. The project card retains screenshot, technical details, and the clickable whole-card behavior.

## Design system

`styles/tokens.css` contains the existing theme colors, card border and radius, container width, control sizes, header height, typography values, gaps, and transition timing. Dark and light modes use the original `light-dark()` values and the existing data-theme selector. `lib/theme.js` contains the existing pre-hydration initializer and toggle logic.

Styles are imported through `styles.css` in the original cascade order. Global rules still contain legacy cross-section selectors and initial component rules where moving them would change precedence. The responsive, motion, print, and later component-specific groups are separated without changing breakpoints or selector specificity. The common card surface is shared by the three card variants. Adjust values through the tokens and respect the original import sequence.

## Data and assets

The technology registry has one stable ID per canonical technology, a displayed name, and a local icon source. An optional display override retains context-specific wording, for example REST API versus REST APIs. The Hugging Face technology mark stays monochrome while its social mark remains full color. `iconRegistry.js` derives technology mappings from this registry and supplies additional concept, brand, project, company, and alias mappings.

Asset paths are built in `assets.js` using the existing BASE_PATH. Project media keeps both optimized WebP and original JPG sources. `lib/metadata.js` owns page metadata and Person JSON-LD, sharing profile, social, education, and asset data. The sitemap and robots use the same canonical site value. No public asset moved or changed.

The GitHub Pages workflow and Next.js export configuration are unchanged. The postbuild step keeps the historical CV URL available alongside the canonical PDF.
