import{j as e}from"./jsx-runtime-u17CrQMm.js";import{useMDXComponents as t}from"./index-pdsFXGr4.js";import{M as r}from"./blocks-7UQvGmHH.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";function i(o){const n={code:"code",h1:"h1",h2:"h2",hr:"hr",p:"p",strong:"strong",...t(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Suunnittelujarjestelma/Perustat/Komponenttiopas",summary:"Use-case guide: which component to reach for first in each situation. Read this before calling get-documentation on individual components."}),`
`,e.jsx(n.h1,{id:"komponenttiopas-component-guide",children:"Komponenttiopas (Component Guide)"}),`
`,e.jsxs(n.p,{children:["This page groups every ",e.jsx(n.code,{children:"@repo/ui"})," component by ",e.jsx(n.strong,{children:"use-case"}),` rather than atomic level.
Use it as the entry point to decide which component to look up next.`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"pelilogiikka-gameplay-mechanics",children:"Pelilogiikka (Gameplay mechanics)"}),`
`,e.jsxs(n.p,{children:[`| Component | When to use |
|-----------|-------------|
| `,e.jsx(n.code,{children:"StationConnections"}),` | Game board / world map. Renders a compass-rose of connected stations around a central node with animated framer-motion transitions. The most complex component in the library. |
| `,e.jsx(n.code,{children:"ProgressClock"})," | Segmented radial clock (",e.jsx(n.code,{children:"4 / 6 / 8 / 10 / 12"})," slices or uncalibrated ",e.jsx(n.code,{children:"null"}),` ring) for between-episode research and ship projects. |
| `,e.jsx(n.code,{children:"DowntimeAllocator"})," | Between-episode ",e.jsx(n.code,{children:"5n20"}),` pool allocator (reduced 1:1 by active harmit, without attribute dice) for Hahmon lepo, Tutkimus-kellot, Projekti-kellot, and Keikkavalmistautuminen. |
| `,e.jsx(n.code,{children:"DicePoolAllocator"}),` | Pre-roll phase: let the player distribute a fixed pool of d20s across named action axes. Has an optional attribute die toggle per axis. |
| `,e.jsx(n.code,{children:"DicePoolTracker"}),` | During / post-roll: display an existing dice pool and let the player toggle individual dice as spent. Groups dice by face count. |
| `,e.jsx(n.code,{children:"DiceRoller"}),` | Simple one-click dice roll widget. Use for quick rolls when full allocator is not needed. |
| `,e.jsx(n.code,{children:"DiceIcon"}),` | A single decorative or semantic die face (d4 / d6 / d8 / d10 / d12 / d20 / swirl). Use standalone inside game UI or as a visual accent. |
| `,e.jsx(n.code,{children:"StatBlock"}),` | Read-only stat display. Shows a label, numeric value, optional max, and an icon. Use for character sheet display. |
| `,e.jsx(n.code,{children:"ActiveStatBlock"}),` | Interactive stat display with +/− controls. Use when the value can change during play (e.g. HP, Sisu). |
| `,e.jsx(n.code,{children:"EnduranceBlock"}),` | Composite Kesto (endurance) widget: two sub-attributes with passive dice on the left, an increment/decrement Kesto value on the right. |
| `,e.jsx(n.code,{children:"AttributeCard"}),` | Character attribute card with dice visualisation. Converts an allocation value into the tiered d4–d20 dice representation. |
| `,e.jsx(n.code,{children:"AspectTag"})," | Inline harm or skill tag chip. Use ",e.jsx(n.code,{children:'variant="harm"'})," for conditions/wounds (healable), ",e.jsx(n.code,{children:'variant="skill"'}),` for acquired skills (removable/custom). |
| `,e.jsx(n.code,{children:"SkillTagList"})," | A managed list of ",e.jsx(n.code,{children:"AspectTag"}),` skill items with inline add / rename / remove. Use on character sheets. |
| `,e.jsx(n.code,{children:"SkillMasonry"}),` | A browsable, searchable, obscurable masonry grid of skill items. Use for the skill catalogue view. |
| `,e.jsx(n.code,{children:"GameTerm"})," | Inline typographic emphasis for game terms (e.g. ",e.jsx(n.strong,{children:"Kesto"}),", ",e.jsx(n.strong,{children:"Sisu"}),"). Not a chip — purely inline text. |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"lomakkeet-ja-syötteet-forms--inputs",children:"Lomakkeet ja syötteet (Forms & inputs)"}),`
`,e.jsxs(n.p,{children:[`| Component | When to use |
|-----------|-------------|
| `,e.jsx(n.code,{children:"Input"}),` | Single-line text input. The standard text field for all forms. |
| `,e.jsx(n.code,{children:"TextArea"}),` | Multi-line text input. |
| `,e.jsx(n.code,{children:"EditableField"})," | Inline editable text. Shows a static label + clickable text that becomes an ",e.jsx(n.code,{children:"Input"})," or ",e.jsx(n.code,{children:"TextArea"})," on click. Use ",e.jsx(n.code,{children:"multiline"})," for paragraph fields. Use ",e.jsx(n.code,{children:"readOnly"}),` to lock. |
| `,e.jsx(n.code,{children:"Select"}),` | Dropdown/select control. |
| `,e.jsx(n.code,{children:"Checkbox"}),` | Single checkbox. For grouped choices use a list of these. |
| `,e.jsx(n.code,{children:"RadioGroup"}),` | Single-choice radio group. |
| `,e.jsx(n.code,{children:"Switch"}),` | Binary toggle (on/off). Use instead of Checkbox when the action takes immediate effect. |
| `,e.jsx(n.code,{children:"ToggleButton"}),` | A button that acts as an on/off toggle with pressed-state styling. |
| `,e.jsx(n.code,{children:"ToolButton"})," | Lightweight utility control for edit/manage actions on content surfaces (Muokkaa, Piilota, Julkaise). Use instead of ",e.jsx(n.code,{children:"Button"}),` when the control is a tool, not a call to action. |
| `,e.jsx(n.code,{children:"FieldLabel"}),` | Form field label. Pair with any input. |
| `,e.jsx(n.code,{children:"FieldError"})," | Form field error message. Pair with any input that can show validation errors. |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"palaute-käyttäjälle-user-feedback",children:"Palaute käyttäjälle (User feedback)"}),`
`,e.jsxs(n.p,{children:[`| Component | When to use |
|-----------|-------------|
| `,e.jsx(n.code,{children:"ToastProvider"})," / ",e.jsx(n.code,{children:"useToast"})," | Transient pop-up notifications (success, error, warning, info). Wrap app in ",e.jsx(n.code,{children:"ToastProvider"}),"; call ",e.jsx(n.code,{children:"useToast().toast(...)"}),` to trigger. |
| `,e.jsx(n.code,{children:"NoticePanel"}),` | Persistent inline callout. Use for success confirmation panels, informational sidebars, or error banners that stay on screen. |
| `,e.jsx(n.code,{children:"LoadingState"}),` | Full-area loading placeholder shown while async data is fetching. |
| `,e.jsx(n.code,{children:"Skeleton"})," / ",e.jsx(n.code,{children:"SkeletonText"})," / ",e.jsx(n.code,{children:"SkeletonCard"})," | Inline shimmer placeholders for individual elements. Prefer over ",e.jsx(n.code,{children:"LoadingState"}),` for partial updates. |
| `,e.jsx(n.code,{children:"AnchoredTooltip"})," | CSS-anchor-positioned tooltip. Use for hover descriptions, station names on the game board, or loading-state tooltips on buttons. |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"navigaatio-ja-rakenne-navigation--structure",children:"Navigaatio ja rakenne (Navigation & structure)"}),`
`,e.jsxs(n.p,{children:[`| Component | When to use |
|-----------|-------------|
| `,e.jsx(n.code,{children:"TopNav"})," / ",e.jsx(n.code,{children:"TopNavList"})," / ",e.jsx(n.code,{children:"TopNavLink"})," / ",e.jsx(n.code,{children:"TopNavDropdown"})," | Primary horizontal ",e.jsx(n.strong,{children:"navigation"})," (router). Renders a semantic ",e.jsx(n.code,{children:"<nav>"}),"; links use ",e.jsx(n.code,{children:"NavLink"})," with ",e.jsx(n.code,{children:'aria-current="page"'}),". Pair ",e.jsx(n.code,{children:"TopNavDropdown"})," with ",e.jsx(n.code,{children:"TopNavList"}),` for small viewports. |
| `,e.jsx(n.code,{children:"Tabs"})," / ",e.jsx(n.code,{children:"TabsList"})," / ",e.jsx(n.code,{children:"TabsTrigger"})," / ",e.jsx(n.code,{children:"TabsContent"})," | ",e.jsx(n.strong,{children:"In-page tab panels"})," (state-driven). Full ARIA tab pattern (arrow keys, ",e.jsx(n.code,{children:"tablist"})," / ",e.jsx(n.code,{children:"tab"})," / ",e.jsx(n.code,{children:"tabpanel"}),"). Not for changing routes — use ",e.jsx(n.code,{children:"TopNavLink"}),` for that. |
| `,e.jsx(n.code,{children:"Sidebar"})," | Collapsible side navigation panel. Contains a ",e.jsx(n.code,{children:"SidebarNav"})," of ",e.jsx(n.code,{children:"Button"})," items. Uses ",e.jsx(n.code,{children:"useSidebar()"}),` hook for controlled expand/collapse. |
| `,e.jsx(n.code,{children:"Drawer"})," | Slide-in side panel. Use for contextual detail panels, not for primary navigation. ",e.jsx(n.code,{children:"useDrawer()"}),` hook for control. |
| `,e.jsx(n.code,{children:"Dialog"}),` | Modal dialog with focus trap, title, description, footer actions. Use for confirmations and forms requiring focused interaction. |
| `,e.jsx(n.code,{children:"ArticleProgressNavigator"}),` | Vertical progress rail for long-form content. Shows section markers and scroll progress. Used in ruleset / episodes articles. |
| `,e.jsx(n.code,{children:"Link"})," | Styled anchor / router link. Use instead of ",e.jsx(n.code,{children:"<a>"})," for all internal navigation. |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"sisältö-ja-typografia-content--typography",children:"Sisältö ja typografia (Content & typography)"}),`
`,e.jsxs(n.p,{children:[`| Component | When to use |
|-----------|-------------|
| `,e.jsx(n.code,{children:"Heading"})," | Semantic heading (",e.jsx(n.code,{children:"h1"}),"–",e.jsx(n.code,{children:"h6"}),") with automatic level management via ",e.jsx(n.code,{children:"HeadingLevelProvider"}),". Never use raw ",e.jsx(n.code,{children:"<h1>"}),"–",e.jsx(n.code,{children:"<h6>"}),` in the design system. |
| `,e.jsx(n.code,{children:"Text"})," | Body and UI text. Supports ",e.jsx(n.code,{children:"variant"}),` (body, lead, muted, small, mono, etc.). |
| `,e.jsx(n.code,{children:"MarkdownRenderer"}),` | Renders a markdown string as safe, styled HTML. Use for user-generated or CMS-authored content. |
| `,e.jsx(n.code,{children:"TextSection"})," | A ",e.jsx(n.code,{children:"<section>"})," container that optionally renders an auto-levelled heading. Use ",e.jsx(n.code,{children:'variant="bordered"'})," with the ",e.jsx(n.code,{children:"actions"})," slot to display article-length content (e.g. recap text) with a visible section boundary and inline utility controls (ToolButtons for edit/publish). Use ",e.jsx(n.code,{children:'variant="default"'}),` to group paragraphs with consistent vertical rhythm only. |
| `,e.jsx(n.code,{children:"Code"}),` | Inline or block code with monospace styling. |
| `,e.jsx(n.code,{children:"List"})," / ",e.jsx(n.code,{children:"ListItem"})," | Styled ",e.jsx(n.code,{children:"<ul>"})," / ",e.jsx(n.code,{children:"<li>"}),` with consistent spacing. |
| `,e.jsx(n.code,{children:"Badge"}),` | Small status / label chip. Use for tags, counts, and statuses. |
| `,e.jsx(n.code,{children:"Icon"}),` | Lucide icon wrapper. Always use this instead of importing Lucide icons directly — it enforces a consistent size scale. |
| `,e.jsx(n.code,{children:"GameTerm"})," | Inline emphasis for domain-specific game terminology. |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"konsoli-elevated-game-hud",children:"Konsoli (elevated game HUD)"}),`
`,e.jsxs(n.p,{children:[`| Component | When to use |
|-----------|-------------|
| `,e.jsx(n.code,{children:"ConsoleViewport"})," | Full-viewport (",e.jsx(n.code,{children:"100dvh"}),") game shell with starfield canvas and layered ",e.jsx(n.code,{children:"topBar"}),", ",e.jsx(n.code,{children:"stage"}),", ",e.jsx(n.code,{children:"overlay"}),", and ",e.jsx(n.code,{children:"dock"}),` slots. |
| `,e.jsx(n.code,{children:"ConsoleSheet"})," | Elevated floating HUD window that acts as a 3-position mobile bottom sheet (",e.jsx(n.code,{children:"peek"})," / ",e.jsx(n.code,{children:"half"})," / ",e.jsx(n.code,{children:"full"}),`) and a right-hand console panel on desktop. |
| `,e.jsx(n.code,{children:"ConsoleDock"})," / ",e.jsx(n.code,{children:"ConsoleDockItem"})," | Bottom thumb-dock with ",e.jsx(n.code,{children:"min-h-11"})," touch targets, active border glow, badge count, and optional ",e.jsx(n.code,{children:"utilityBar"}),` for deck filters. |
| `,e.jsx(n.code,{children:"ConsolePill"})," | Floating monospace telemetry pill or interactive toggle (",e.jsx(n.code,{children:"neutral"}),", ",e.jsx(n.code,{children:"secondary"}),", ",e.jsx(n.code,{children:"alert"}),", ",e.jsx(n.code,{children:"accent"}),`). |
| `,e.jsx(n.code,{children:"ConsoleRow"})," | Compact terminal list row with left status accent rail (",e.jsx(n.code,{children:"normal"}),", ",e.jsx(n.code,{children:"active"}),", ",e.jsx(n.code,{children:"warning"}),", ",e.jsx(n.code,{children:"locked"}),`), leading slot, badge, and non-nested actions. |
| `,e.jsx(n.code,{children:"ConsoleButton"})," | Elevated chamfered game action button (",e.jsx(n.code,{children:"primary"}),", ",e.jsx(n.code,{children:"secondary"}),", ",e.jsx(n.code,{children:"outline"}),", ",e.jsx(n.code,{children:"danger"}),", ",e.jsx(n.code,{children:"ghost"}),") supporting ",e.jsx(n.code,{children:"useObscured()"}),` glitch lock. |
| `,e.jsx(n.code,{children:"HudPanel"})," | Chamfered terminal frame for standalone telemetry blocks inside elevated layouts (",e.jsx(n.code,{children:"default"}),", ",e.jsx(n.code,{children:"accent"}),", ",e.jsx(n.code,{children:"alert"}),", ",e.jsx(n.code,{children:"locked"}),`). |
| `,e.jsx(n.code,{children:"ShipBootOverlay"})," | Skippable retro-space-opera OS handshake overlay displayed when entering Aamunkoi. |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"kortit-ja-pintaelementit-cards--surfaces",children:"Kortit ja pintaelementit (Cards & surfaces)"}),`
`,e.jsxs(n.p,{children:[`| Component | When to use |
|-----------|-------------|
| `,e.jsx(n.code,{children:"Card"})," | The primary surface container. Choose ",e.jsx(n.code,{children:"variant"})," for intent: ",e.jsx(n.code,{children:"surface"})," (default), ",e.jsx(n.code,{children:"outline"}),", ",e.jsx(n.code,{children:"highlight"}),", ",e.jsx(n.code,{children:"subtle"}),", ",e.jsx(n.code,{children:"interactive"})," (clickable), ",e.jsx(n.code,{children:"callout"}),` (left-accented). |
| `,e.jsx(n.code,{children:"ImageElement"}),` | Themed image with optional caption. Use for article images and character portraits. |
| `,e.jsx(n.code,{children:"ObscuredWrapper"})," | Wraps any content in a blur/disabled overlay when ",e.jsx(n.code,{children:"revealed={false}"}),`. Use for hidden game content that requires a reveal action. |
| `,e.jsx(n.code,{children:"AspectTag"}),` | See Gameplay section — also usable as a generic labelling chip. |
| `,e.jsx(n.code,{children:"Separator"})," | Horizontal rule / divider. |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"sivupohjat-ja-layout-page-templates--layout",children:"Sivupohjat ja layout (Page templates & layout)"}),`
`,e.jsxs(n.p,{children:[`| Component | When to use |
|-----------|-------------|
| `,e.jsx(n.code,{children:"Page"})," | Top-level content wrapper. Sets max-width (1280px), centres content, resets heading levels to ",e.jsx(n.code,{children:"h1"}),". Always use as the outermost content container inside ",e.jsx(n.code,{children:"TabsContent"}),`. |
| `,e.jsx(n.code,{children:"PageBody"})," | Main scrollable content column inside ",e.jsx(n.code,{children:"Page"}),`. |
| `,e.jsx(n.code,{children:"PageAside"})," | Sticky aside column inside ",e.jsx(n.code,{children:"Page"}),` (e.g. for the progress navigator). |
| `,e.jsx(n.code,{children:"Stack"})," | Flexbox column/row with consistent gap. Use instead of writing raw ",e.jsx(n.code,{children:"flex"}),` wrappers. |
| `,e.jsx(n.code,{children:"Grid"}),` | CSS grid wrapper. Use for multi-column card grids. |
| `,e.jsx(n.code,{children:"Container"})," | Centred max-width wrapper. Lighter than ",e.jsx(n.code,{children:"Page"}),`; use inside sections. |
| `,e.jsx(n.code,{children:"Hero"}),` | Full-width header section with title, description, optional background image, and children. |
| `,e.jsx(n.code,{children:"HeroCanvas"})," | Canvas animation of Accent Blue liquid-space currents, bubbles, orbital telemetry, and a rotating 3D d20 used inside ",e.jsx(n.code,{children:"Hero"}),`. Usually auto-included. |
| `,e.jsx(n.code,{children:"OldHero"})," | Legacy full-width header section preserved with the earlier twinkling starfield and circular planet (",e.jsx(n.code,{children:"OldHeroCanvas"}),`). |
| `,e.jsx(n.code,{children:"OldHeroCanvas"})," | Legacy starfield and circular planet canvas used inside ",e.jsx(n.code,{children:"OldHero"}),". |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"median-ja-interaktion-erikoiskomponentit-media--interaction",children:"Median ja interaktion erikoiskomponentit (Media & interaction)"}),`
`,e.jsxs(n.p,{children:[`| Component | When to use |
|-----------|-------------|
| `,e.jsx(n.code,{children:"VideoCta"}),` | Embedded YouTube player with a CTA overlay button. Use on landing / campaign pages. |
| `,e.jsx(n.code,{children:"Tabs"})," | See Navigation & structure — in-page tab panels. |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"apuvälineet-utilities--no-ui-rendered",children:"Apuvälineet (Utilities — no UI rendered)"}),`
`,e.jsxs(n.p,{children:[`| Component | When to use |
|-----------|-------------|
| `,e.jsx(n.code,{children:"ThemeContext"})," / ",e.jsx(n.code,{children:"useCurrentTheme"}),` | Read or override the current CSS theme. |
| `,e.jsx(n.code,{children:"HeadingLevelProvider"}),` | Override the automatic heading level inside a subtree. |
| `,e.jsx(n.code,{children:"useFocusTrap"}),` | Hook that traps keyboard focus inside a container (used by Dialog / Drawer). |
| `,e.jsx(n.code,{children:"useObscured"})," | Hook that returns ",e.jsx(n.code,{children:"true"})," if an ancestor ",e.jsx(n.code,{children:"ObscuredWrapper"}),` is hiding content. |
| `,e.jsx(n.code,{children:"useObscuredGlitch"}),` | Hook providing CSS vars for the glitch animation used in obscured elements. |
| `,e.jsx(n.code,{children:"useSurfaceSpotlight"})," | Hook updating ",e.jsx(n.code,{children:"--spotlight-x"}),"/",e.jsx(n.code,{children:"--spotlight-y"}),` on hoverable mouse surfaces without React re-renders. |
| `,e.jsx(n.code,{children:"cn"}),` | Tailwind class merge utility. Always use this instead of string concatenation for className. |
| `,e.jsx(n.code,{children:"obscureString"})," | Replaces a string with visually similar glitch characters. |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"teematietoisuus-theme-awareness",children:"Teematietoisuus (Theme awareness)"}),`
`,e.jsxs(n.p,{children:["All components accept an optional ",e.jsx(n.code,{children:"theme?: Theme"})," prop that scopes ",e.jsx(n.code,{children:"data-theme"}),` to the component root.
Available themes: `,e.jsx(n.code,{children:"base"})," | ",e.jsx(n.code,{children:"inverted"})," | ",e.jsx(n.code,{children:"primary-light"})," | ",e.jsx(n.code,{children:"primary-dark"})," | ",e.jsx(n.code,{children:"secondary-light"})," | ",e.jsx(n.code,{children:"secondary-dark"})," | ",e.jsx(n.code,{children:"accent-light"})," | ",e.jsx(n.code,{children:"accent-dark"}),"."]}),`
`,e.jsxs(n.p,{children:["For full theme token documentation, see ",e.jsx(n.strong,{children:"Teemajärjestelmä"})," in the Storybook docs."]})]})}function j(o={}){const{wrapper:n}={...t(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(i,{...o})}):i(o)}export{j as default};
