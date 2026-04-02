import { useMemo, useState } from 'react'
import Reveal from './components/Reveal'
import SectionHeading from './components/SectionHeading'
import SmartGuide from './components/SmartGuide'

const navigation = [
  { label: 'Why Princetown', href: '#why' },
  { label: 'Plan', href: '#plan' },
  { label: 'Trail', href: '#trail' },
  { label: 'Visit Responsibly', href: '#responsible' },
  { label: 'On Site', href: '#onsite' },
  { label: 'Voices', href: '#voices' },
  { label: 'Prison Story', href: '#prison-story' },
]

const footerLinks = [
  { label: 'About the Strategy', href: '#why' },
  { label: 'Trail Explorer', href: '#trail' },
  { label: 'Plan Your Visit', href: '#plan' },
  { label: 'Accessibility', href: '#plan' },
  { label: 'Prototype Notes', href: '#top' },
]

const themeCards = [
  {
    title: 'Prison Heritage',
    text: "Princetown's identity is inseparable from the history of Dartmoor Prison. But the prison story is wider than a single building: it connects to labour, conflict, memory and village life.",
    accent: 'bg-[radial-gradient(circle_at_top,rgba(65,78,70,0.32),transparent_60%)]',
  },
  {
    title: 'History & Memorial Landscape',
    text: 'Churches, graves, historic buildings and traces of infrastructure reveal a settlement shaped by prisoners of war, local communities and changing uses of the moor.',
    accent: 'bg-[radial-gradient(circle_at_top,rgba(120,112,96,0.26),transparent_58%)]',
  },
  {
    title: 'Moorland Scenery & Outdoor Routes',
    text: "Princetown is also a gateway to Dartmoor's open landscapes - a place for walking, cycling, weather, space and slower forms of travel.",
    accent: 'bg-[radial-gradient(circle_at_top,rgba(110,130,113,0.26),transparent_58%)]',
  },
]

const planningTabs = [
  {
    id: 'getting-here',
    label: 'Getting Here',
    kicker: 'Travel with conditions in mind',
    text: 'Princetown sits in the centre of Dartmoor and is best approached with planning in mind. Check road conditions, weather and local travel options before setting out.',
    bullets: [
      'Road-based access remains the most direct arrival mode, with parking at Princetown car park acting as a clear visitor gateway.',
      'Bus access is valuable but limited, so visitors benefit from up-front journey clarity rather than last-minute decision-making.',
      'A real platform could connect selected transport providers and seasonal service updates in one planning layer.',
    ],
    stats: ['Village gateway', 'Plan bus times early', 'Parking near heritage core'],
  },
  {
    id: 'stay',
    label: 'Stay',
    kicker: 'Support slower, longer visits',
    text: 'Choose from village accommodation and nearby places to stay, depending on whether you are visiting for a day trip, a short heritage break or a walking-focused stay.',
    bullets: [
      'The platform frames overnight stays as part of a slower, lower-pressure visit rather than high-volume demand.',
      'Suggested stays can be filtered by heritage break, walking trip or accessible base.',
      'Trusted third-party booking links could be layered in without turning the site into a generic booking engine.',
    ],
    stats: ['Day trip or short break', 'Village-scale stays', 'Low-friction onward planning'],
  },
  {
    id: 'eat-drink',
    label: 'Eat & Drink',
    kicker: 'Build local stops into the journey',
    text: 'Discover cafes, local stops and classic village food-and-drink options before you arrive, and build them into your day.',
    bullets: [
      'Use the planner to place breaks near the trail rather than making food stops feel separate from heritage discovery.',
      'The platform highlights local options such as The Plume of Feathers, The Fox Tor Cafe, Dewerstone Coffee, the Post Office & Stores, The Old Police Station Cafe, The Prince of Wales and the Dartmoor Brewery Shop.',
      'Food-and-drink visibility helps visitors spread their visit across the village in a more confident, lower-friction way.',
    ],
    stats: ['7 local stop cues', 'Linked to trail', 'Supports local spend'],
  },
  {
    id: 'access',
    label: 'Accessibility & Essentials',
    kicker: 'Practical information before arrival',
    text: 'Find practical information on facilities, route suitability, weather awareness and visitor essentials before starting your visit.',
    bullets: [
      'Facilities include toilets, cafes, pubs and orientation points in the village core.',
      'Route cards foreground terrain, distance and exposure so visitors can choose appropriately, including easy-access framing.',
      'Water, shelter, return points and rest stops are treated as part of the experience design, not just an afterthought.',
    ],
    stats: ['Toilets and essentials', 'Easy-access cues', 'Moorland exposure warning'],
  },
]

const itineraries = [
  {
    id: 'one-day',
    label: '1-Day Visit',
    summary:
      "A concise introduction to Princetown's heritage core, including the prison museum, village history and a short trail route.",
    route: 'Distance 2.1 km',
    terrain: 'Gentle village walking',
    warning: 'Best in changeable weather windows',
    highlights: ['Visitor Centre', 'Prison Museum', 'Church', 'Village stop for food'],
  },
  {
    id: 'two-day',
    label: '2-Day Visit',
    summary:
      'A slower visit with more time for local stops, moorland atmosphere and deeper heritage exploration.',
    route: 'Distance 4.8 km across two days',
    terrain: 'Village core plus optional moor edge walking',
    warning: 'Ideal for visitors wanting a slower pace',
    highlights: ['Trail on day one', 'Memorial landscape', 'Longer cafe pauses', 'Landscape time'],
  },
  {
    id: 'heritage-focus',
    label: 'Heritage Focus',
    summary:
      'A story-led route linking the prison, memorial sites, church and village history.',
    route: 'Distance 2.4 km',
    terrain: 'Mostly paved with short heritage detours',
    warning: 'Reflective route; allow time at memorial sites',
    highlights: ['Entrance Arch', 'Mass Graves', 'Church', 'Museum interpretation'],
  },
  {
    id: 'walking-focus',
    label: 'Walking & Landscape Focus',
    summary:
      'A route designed around Dartmoor scenery, open space and a more outdoor-centred experience.',
    route: 'Distance 3.7 km easy access base plus optional extensions',
    terrain: 'Mixed surfaces, exposed stretches',
    warning: 'Strong weather awareness needed on open moorland edges',
    highlights: ['Open views', 'Historic routes', 'Atmospheric return into village', 'Practical rest points'],
  },
]

const trailStops = [
  {
    id: 'plume',
    title: 'The Plume of Feathers',
    short: 'Historic pub and social anchor on the trail.',
    why: 'A living village stop that helps connect heritage exploration with contemporary local life.',
    x: 67,
    y: 83,
    mood: 'Village life',
  },
  {
    id: 'visitor-centre',
    title: 'DNPA Princetown Visitor Centre and Jack Wigmore Garden',
    short: 'Interpretive anchor and orientation point for beginning the route.',
    why: 'Acts as a practical and storytelling gateway, helping visitors frame their visit before moving deeper into the village.',
    x: 61,
    y: 76,
    mood: 'Orientation',
  },
  {
    id: 'lamp-post',
    title: 'The Jubilee Lamp Post',
    short: 'A modest but memorable marker in the public realm.',
    why: 'Shows how small civic features can help structure village identity and route legibility.',
    x: 68,
    y: 78,
    mood: 'Village landmark',
  },
  {
    id: 'power-stations',
    title: 'The Old Power Stations',
    short: 'Infrastructure traces tied to labour and adaptation.',
    why: 'Reminds visitors that Princetown\'s story is also about systems, work and technological change.',
    x: 26,
    y: 68,
    mood: 'Infrastructure',
  },
  {
    id: 'railway',
    title: 'The Last Railway Building (Stables)',
    short: 'A surviving fragment of Princetown\'s transport history.',
    why: 'Helps explain how people, supplies and movement once connected this remote village more directly to wider networks.',
    x: 8,
    y: 78,
    mood: 'Historic movement',
  },
  {
    id: 'school',
    title: 'The Primary School',
    short: 'A marker of everyday community life within a place often known for a single institution.',
    why: 'Balances the heritage narrative by keeping village life visible alongside prison history.',
    x: 49,
    y: 58,
    mood: 'Community',
  },
  {
    id: 'church',
    title: 'St Michael and All Angels Church',
    short: 'Built by prisoners of war and central to the village\'s memorial story.',
    why: 'One of the clearest links between conflict, labour, religion and place in Princetown.',
    x: 19,
    y: 39,
    mood: 'Memory',
  },
  {
    id: 'ladies-club',
    title: 'Ladies\' Club (site of old barracks)',
    short: 'A site revealing earlier military and settlement layers.',
    why: 'Adds depth to the village story beyond the prison walls themselves.',
    x: 51,
    y: 35,
    mood: 'Barracks history',
  },
  {
    id: 'arch',
    title: 'HMP Dartmoor Entrance Arch',
    short: 'An iconic threshold structure and symbolic marker.',
    why: 'Reflects the physical and psychological presence of the prison in the life of the village.',
    x: 42,
    y: 14,
    mood: 'Threshold',
  },
  {
    id: 'graves',
    title: 'French and American Mass Graves',
    short: 'A reflective memorial site connected to prisoners of war and remembrance.',
    why: 'Encourages a slower, more respectful reading of Princetown\'s international and memorial significance.',
    x: 81,
    y: 14,
    mood: 'Memorial',
  },
  {
    id: 'museum',
    title: 'HMP Dartmoor Prison Museum',
    short: 'A starting point for understanding the prison story and its changing role.',
    why: 'Offers an interpretive foundation, but works best when linked to the wider village landscape rather than treated in isolation.',
    x: 27,
    y: 10,
    mood: 'Interpretation',
  },
]

const trailAmenities = [
  'Car park',
  'Bus stop',
  'Toilets',
  'Water fountain',
  'Food and drink stops',
  'Short return points',
]

const foodDrinkMarkers = [
  { id: 'A', title: 'The Plume of Feathers', x: 67, y: 83 },
  { id: 'B', title: 'The Fox Tor Cafe', x: 79, y: 74 },
  { id: 'C', title: 'Dewerstone Coffee', x: 66, y: 63 },
  { id: 'D', title: 'Post Office & Stores', x: 58, y: 58 },
  { id: 'E', title: 'The Old Police Station Cafe', x: 46, y: 52 },
  { id: 'F', title: 'The Prince of Wales', x: 46, y: 48 },
  { id: 'G', title: 'Dartmoor Brewery Shop', x: 10, y: 61 },
]

const utilityMarkers = [
  { label: 'P', x: 30, y: 8, kind: 'parking' },
  { label: 'P', x: 40, y: 70, kind: 'parking' },
  { label: 'WC', x: 49, y: 72, kind: 'wc' },
  { label: 'BUS', x: 65, y: 66, kind: 'bus' },
  { label: 'BUS', x: 80, y: 69, kind: 'bus' },
  { label: 'BUS', x: 50, y: 50, kind: 'bus' },
  { label: 'BUS', x: 41, y: 13, kind: 'bus' },
]

const roadLabels = [
  { label: 'PLYMOUTH HILL', x: 38, y: 96, rotate: -7 },
  { label: 'TAVISTOCK RD', x: 53, y: 62, rotate: 63 },
  { label: 'TWO BRIDGES RD', x: 92, y: 76, rotate: -9 },
  { label: 'TOR ROYAL LN', x: 78, y: 88, rotate: 80 },
]

const responsibilityCards = [
  {
    title: 'Prepare for the Weather',
    text: 'Conditions can change quickly. Dress appropriately, check forecasts and plan with flexibility.',
  },
  {
    title: 'Respect Heritage Sites',
    text: 'Many sites are places of memory as well as interest. Please visit thoughtfully and respectfully.',
  },
  {
    title: 'Travel Lightly',
    text: 'Make use of walkable routes, plan your stops in advance and avoid unnecessary pressure on the village.',
  },
  {
    title: 'Know the Route',
    text: 'Use mapped trail guidance and practical visitor information to move more confidently through the village.',
  },
  {
    title: 'Understand Exposure',
    text: 'Open moorland conditions can feel harsher than the village core. Route cards should always flag exposure and easy return points.',
  },
]

const onSiteFeatures = [
  {
    id: 'audio',
    title: 'QR Audio Guide',
    text: 'Scan at key sites to hear short story-led interpretation as you move through the village.',
    previewTitle: 'Audio stop 04',
    previewCopy:
      'The Old Power Stations reveal how Princetown is not only a prison story, but also a story of infrastructure, labour and adaptation on the moor.',
  },
  {
    id: 'multilingual',
    title: 'Multilingual Interpretation',
    text: 'Access selected content in more than one language to broaden understanding and accessibility.',
    previewTitle: 'Language layer',
    previewCopy:
      'Selected site introductions can be switched quickly without changing the look of the experience, helping more visitors interpret the place with confidence.',
  },
  {
    id: 'stamps',
    title: 'Trail Stamps',
    text: 'Collect digital stamps or badges as you complete key stops along the route.',
    previewTitle: 'Stamp collection',
    previewCopy:
      'Museum, Church, Memorial and Moorland stamps reward completion while keeping the interaction lightweight and optional.',
  },
  {
    id: 'game',
    title: 'Mini Trail Game',
    text: 'Answer prompts, unlock clues and turn heritage discovery into a more active experience.',
    previewTitle: 'Trail clue',
    previewCopy:
      'A playful layer asks visitors to notice details in the landscape rather than rushing to the next stop, making interpretation more participatory.',
  },
  {
    id: 'reflections',
    title: 'Visitor Reflections Wall',
    text: 'Share what stayed with you, what surprised you, and what Princetown should keep, change or amplify. Feedback becomes part of a living digital layer of the destination.',
    previewTitle: 'Reflection prompt',
    previewCopy:
      'What did you notice first? Visitors leave concise thoughts that extend the visit beyond static information and add a human layer to the archive.',
  },
]

const reflectionPrompts = [
  'What should Princetown keep?',
  'What surprised you here?',
  'What would you bring back?',
  'What should be amplified?',
  'What did you notice first?',
  'Describe Princetown in three words',
]

const initialReflections = [
  {
    id: 1,
    prompt: 'What did you notice first?',
    theme: 'Atmosphere',
    text: 'The weather changed everything - it made the village feel harsher, but also more memorable.',
  },
  {
    id: 2,
    prompt: 'What surprised you here?',
    theme: 'Memory',
    text: 'I expected the prison story. I did not expect the memorial sites to stay with me more.',
  },
  {
    id: 3,
    prompt: 'What should be amplified?',
    theme: 'Heritage',
    text: 'It feels small, quiet and layered - like a place that needs better storytelling, not bigger development.',
  },
  {
    id: 4,
    prompt: 'What surprised you here?',
    theme: 'Heritage',
    text: 'The church and graves made the village feel much more connected to world history than I expected.',
  },
  {
    id: 5,
    prompt: 'What should Princetown keep?',
    theme: 'What to Keep',
    text: 'I would keep the atmosphere, the stone buildings and the sense of remoteness.',
  },
  {
    id: 6,
    prompt: 'What should be amplified?',
    theme: 'Village Life',
    text: 'What should be amplified? The trail, the stories, and the links between the different heritage sites.',
  },
]

const prisonLayers = [
  {
    id: 'incarceration',
    label: 'Incarceration',
    title: 'The prison is central, but not isolated from the village.',
    text: 'The platform treats incarceration as one layer in a wider place-based narrative. Visitors encounter the prison through thresholds, labour histories, memorial sites and everyday village spaces rather than through spectacle alone.',
  },
  {
    id: 'war-prisoners',
    label: 'War Prisoners',
    title: 'Conflict history is embedded in the settlement itself.',
    text: 'From the church to the mass graves, the legacy of prisoners of war is visible across Princetown. These sites give the village a surprisingly international historical reach and call for interpretation that is quiet, precise and respectful.',
  },
  {
    id: 'memorial',
    label: 'Memorial Landscapes',
    title: 'Memory is encountered through places of reflection, not just information panels.',
    text: 'Memorial elements work best when the visitor journey builds in pauses, slower pacing and short forms of context. The prototype uses tone, spacing and audio cues to reinforce that approach.',
  },
  {
    id: 'infrastructure',
    label: 'Village Infrastructure',
    title: 'Rail, power, routes and service buildings broaden the prison story.',
    text: 'Princetown\'s identity was shaped by the practical systems that supported a remote settlement. Interpreting these traces helps visitors understand how the village functioned and evolved.',
  },
  {
    id: 'layered',
    label: 'Layered Histories',
    title: 'The wider village landscape keeps the story ethical and place-specific.',
    text: 'The prototype consistently connects the prison to moorland atmosphere, civic landmarks, food stops and the lived scale of the village. That framing supports a richer and more responsible heritage experience.',
  },
]

function App() {
  const [activePlanTab, setActivePlanTab] = useState(planningTabs[0].id)
  const [activeItinerary, setActiveItinerary] = useState(itineraries[0].id)
  const [activeTrail, setActiveTrail] = useState('visitor-centre')
  const [savedStops, setSavedStops] = useState(['visitor-centre', 'museum'])
  const [activeFeature, setActiveFeature] = useState(onSiteFeatures[0].id)
  const [selectedPrompt, setSelectedPrompt] = useState(reflectionPrompts[0])
  const [reflectionText, setReflectionText] = useState('')
  const [reflections, setReflections] = useState(initialReflections)
  const [posted, setPosted] = useState(false)
  const [activePrisonLayer, setActivePrisonLayer] = useState(prisonLayers[0].id)
  const [guideOpen, setGuideOpen] = useState(true)
  const [guidePrompt, setGuidePrompt] = useState('oneDay')
  const [detailModal, setDetailModal] = useState(null)

  const activePlan = planningTabs.find((tab) => tab.id === activePlanTab)
  const activeRoute = itineraries.find((item) => item.id === activeItinerary)
  const activeStop = trailStops.find((stop) => stop.id === activeTrail)
  const activeLayer = prisonLayers.find((layer) => layer.id === activePrisonLayer)

  const filteredReflections = useMemo(
    () => reflections.filter((reflection) => selectedPrompt === reflection.prompt),
    [reflections, selectedPrompt],
  )

  const routePolyline = trailStops.map((stop) => `${stop.x},${stop.y}`).join(' ')

  function concise(text) {
    const parts = text.split('. ')
    return parts.length > 1 ? `${parts[0]}.` : text
  }

  function openDetailModal(config) {
    setDetailModal(config)
  }

  function handleSaveStop() {
    setSavedStops((current) =>
      current.includes(activeStop.id)
        ? current.filter((stopId) => stopId !== activeStop.id)
        : [...current, activeStop.id],
    )
  }

  function handlePostReflection() {
    if (!reflectionText.trim()) {
      return
    }

    setReflections((current) => [
      {
        id: Date.now(),
        prompt: selectedPrompt,
        theme:
          selectedPrompt === 'Describe Princetown in three words'
            ? 'Atmosphere'
            : selectedPrompt === 'What should be amplified?'
              ? 'Heritage'
              : 'Village Life',
        text: reflectionText.trim(),
      },
      ...current,
    ])
    setReflectionText('')
    setPosted(true)
    window.setTimeout(() => setPosted(false), 2400)
  }

  function openTrailStop(stop) {
    setActiveTrail(stop.id)
  }

  function handleNavClick(href) {
    const target = document.querySelector(href)

    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-40 border-b border-white/45 bg-[rgba(246,243,236,0.72)] backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/70 text-xs font-semibold uppercase tracking-[0.28em] text-ink">
              PC
            </div>
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.32em] text-olive-soft">
                Prototype platform
              </p>
              <p className="font-display text-2xl leading-none text-ink">
                Princetown Connected
              </p>
            </div>
          </a>
          <nav className="hidden items-center gap-5 xl:flex">
            {navigation.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="nav-link"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 hero-mist" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.68),transparent_65%)]" />
          <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-18 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-24 lg:pt-20">
            <Reveal className="relative z-10">
              <h1 className="mt-5 max-w-3xl font-display text-6xl leading-[0.95] text-ink sm:text-7xl lg:text-[5.6rem]">
                Princetown
                <span className="block text-olive">Connected</span>
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-7 text-olive-soft">
                Discover a village shaped by moorland, memory and history - and
                plan a visit that is informed, engaging and low impact.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#plan" className="button-primary">
                  Plan Your Visit
                </a>
                <a href="#trail" className="button-secondary">
                  Explore the Ball &amp; Chain Trail
                </a>
              </div>
              <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-2">
                {[
                  ['Journey flow', 'Inspiration to responsible visiting'],
                  ['Ball & Chain', '11 linked heritage stops'],
                ].map(([label, value]) => (
                  <div key={label} className="info-pill">
                    <p className="text-[0.68rem] uppercase tracking-[0.28em] text-olive-soft">
                      {label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink">{value}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="relative">
              <article className="panel atmospheric-card min-h-[21rem] p-7 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">Story-led destination layer</p>
                    <h2 className="mt-4 font-display text-4xl leading-tight text-white">
                      A calmer, richer way to arrive on the moor
                    </h2>
                    <p className="mt-5 max-w-lg text-sm leading-7 text-white/82">
                      One joined experience for inspiration, route planning,
                      heritage interpretation and responsible visiting.
                    </p>
                  </div>
                  <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-white/70">
                    Demo
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {['Easy-access route', 'Heritage core', 'Low-impact planning'].map((label) => (
                    <span key={label} className="rounded-full border border-white/15 bg-white/8 px-3 py-2 text-xs uppercase tracking-[0.2em] text-white/76">
                      {label}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        <Reveal as="section" id="why" className="section-shell">
          <SectionHeading
            eyebrow="Why Princetown?"
            title="Part prison history, part memorial landscape, part moorland gateway."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {themeCards.map((card) => (
              <article key={card.title} className={`panel panel-hover relative overflow-hidden p-7 ${card.accent}`}>
                <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                <h3 className="mt-4 font-display text-3xl text-ink">{card.title}</h3>
                <p className="mt-4 text-sm leading-7 text-ink-soft">{concise(card.text)}</p>
                <button
                  type="button"
                  onClick={() =>
                    openDetailModal({
                      eyebrow: 'Why it matters',
                      title: card.title,
                      body: card.text,
                      chips: ['Princetown', 'Place identity'],
                    })
                  }
                  className="mt-6 inline-flex rounded-full border border-stone/60 bg-white/60 px-4 py-2 text-sm text-ink transition hover:border-olive/35 hover:bg-white"
                >
                  Read more
                </button>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="plan" className="section-shell">
          <SectionHeading
            eyebrow="Plan Your Visit"
            title="Bring together route planning, practical information and heritage discovery in one place."
          />

          <div className="mt-10 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
            <div className="panel p-4 sm:p-5">
              <div className="grid gap-3">
                {planningTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActivePlanTab(tab.id)}
                    className={`rounded-[1.4rem] border p-4 text-left transition ${
                      activePlanTab === tab.id
                        ? 'border-olive/40 bg-white shadow-[0_12px_36px_rgba(33,42,35,0.12)]'
                        : 'border-transparent bg-white/45 hover:border-stone/60 hover:bg-white/75'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.26em] text-olive-soft">
                      {tab.kicker}
                    </p>
                    <p className="mt-2 font-display text-2xl text-ink">{tab.label}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6">
              <article className="panel p-6 lg:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="eyebrow">{activePlan.kicker}</p>
                    <h3 className="mt-4 font-display text-4xl text-ink">
                      {activePlan.label}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activePlan.stats.map((stat) => (
                      <span key={stat} className="chip">
                        {stat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  {activePlan.bullets.map((item) => (
                    <span key={item} className="chip bg-white/70 normal-case tracking-[0.04em]">
                      {concise(item)}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openDetailModal({
                      eyebrow: 'Planning detail',
                      title: activePlan.label,
                      body: activePlan.text,
                      bullets: activePlan.bullets,
                      chips: activePlan.stats,
                    })
                  }
                  className="mt-6 inline-flex rounded-full border border-stone/60 bg-white px-4 py-2 text-sm text-ink transition hover:border-olive/35"
                >
                  Open planning detail
                </button>
              </article>

              <article className="panel p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">Suggested itineraries</p>
                    <h3 className="mt-4 font-display text-4xl text-ink">
                      Choose a visit shape, then refine the pace.
                    </h3>
                  </div>
                </div>

                <div className="mt-8 grid gap-4 lg:grid-cols-2">
                  {itineraries.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveItinerary(item.id)}
                      className={`rounded-[1.6rem] border p-5 text-left transition ${
                        activeItinerary === item.id
                          ? 'border-olive/45 bg-[rgba(255,255,255,0.86)] shadow-[0_18px_42px_rgba(20,31,25,0.12)]'
                          : 'border-stone/50 bg-white/45 hover:border-olive/35 hover:bg-white/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="font-display text-3xl text-ink">{item.label}</h4>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 rounded-[1.8rem] border border-stone/55 bg-[rgba(233,229,220,0.52)] p-5 md:grid-cols-[0.75fr_1.25fr]">
                  <div>
                    <p className="eyebrow">Route essentials</p>
                    <h4 className="mt-4 font-display text-3xl text-ink">
                      {activeRoute.label}
                    </h4>
                    <p className="mt-4 text-sm leading-7 text-ink-soft">
                      {activeRoute.summary}
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="route-card">
                      <span className="route-card-label">Distance</span>
                      <strong>{activeRoute.route}</strong>
                    </div>
                    <div className="route-card">
                      <span className="route-card-label">Terrain</span>
                      <strong>{activeRoute.terrain}</strong>
                    </div>
                    <div className="route-card sm:col-span-2">
                      <span className="route-card-label">Exposure warning</span>
                      <strong>{activeRoute.warning}</strong>
                    </div>
                    <div className="route-card sm:col-span-2">
                      <span className="route-card-label">Highlights</span>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {activeRoute.highlights.map((item) => (
                          <span key={item} className="chip bg-white/70">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" id="trail" className="section-shell">
          <SectionHeading
            eyebrow="Explore the Ball & Chain Trail"
            title="A digital trail map built around the original Ball & Chain structure."
            intro="The page view stays light; each point opens richer interpretation in a modal."
          />
          <div className="mt-10">
            <article className="panel overflow-hidden p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">Interactive trail map</p>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-ink-soft">
                    Click numbered stops to expand a short description below the map.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trailAmenities.slice(0, 4).map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="trail-stage mt-6">
                <div className="absolute left-6 top-6 z-10 rounded-[1.25rem] border border-white/60 bg-[rgba(255,255,255,0.72)] px-4 py-3 shadow-[0_14px_34px_rgba(15,24,19,0.1)] backdrop-blur">
                  <p className="text-[0.68rem] uppercase tracking-[0.28em] text-olive-soft">
                    Reference map mode
                  </p>
                  <p className="mt-2 font-display text-2xl text-ink">Ball &amp; Chain</p>
                </div>

                <div className="map-note">
                  Note: Museum car park closes at 4 / 4:30 PM
                </div>

                <div className="prison-oval" aria-hidden="true" />
                <div className="map-waternote" aria-hidden="true">
                  Water Fountain 1908
                </div>

                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="route-line" x1="0%" x2="100%" y1="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(112,137,119,0.35)" />
                      <stop offset="100%" stopColor="rgba(59,74,64,0.9)" />
                    </linearGradient>
                    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="1.5" stdDeviation="1.4" floodColor="rgba(27,38,31,0.18)" />
                    </filter>
                  </defs>
                  <path
                    d="M1 85 C13 82, 28 84, 43 81 S67 74, 99 72"
                    fill="none"
                    stroke="rgba(121,120,125,0.68)"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M41 9 C46 17, 48 27, 47 45"
                    fill="none"
                    stroke="rgba(121,120,125,0.68)"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M46 52 C53 58, 59 66, 61 79"
                    fill="none"
                    stroke="rgba(121,120,125,0.68)"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M62 79 C72 77, 83 74, 98 73"
                    fill="none"
                    stroke="rgba(121,120,125,0.68)"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M57 63 C63 58, 70 52, 82 48"
                    fill="none"
                    stroke="rgba(121,120,125,0.68)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <ellipse
                    cx="56"
                    cy="16"
                    rx="17.5"
                    ry="10"
                    fill="rgba(197,204,235,0.45)"
                    stroke="rgba(127,118,112,0.9)"
                    strokeWidth="2.1"
                  />
                  <polyline
                    points={routePolyline}
                    fill="none"
                    stroke="url(#route-line)"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="1 5"
                    filter="url(#softShadow)"
                  />
                </svg>

                {roadLabels.map((road) => (
                  <div
                    key={road.label}
                    className="map-road-label"
                    style={{
                      left: `${road.x}%`,
                      top: `${road.y}%`,
                      transform: `translate(-50%, -50%) rotate(${road.rotate}deg)`,
                    }}
                  >
                    {road.label}
                  </div>
                ))}

                {utilityMarkers.map((marker) => (
                  <div
                    key={`${marker.label}-${marker.x}`}
                    className={`map-utility ${marker.kind}`}
                    style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                  >
                    {marker.label}
                  </div>
                ))}

                {trailStops.map((stop, index) => {
                  const isActive = stop.id === activeTrail

                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => openTrailStop(stop)}
                      className={`trail-stop ${isActive ? 'trail-stop-active' : ''}`}
                      style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
                      aria-label={stop.title}
                    >
                      <span>{index + 1}</span>
                    </button>
                  )
                })}

                {foodDrinkMarkers.map((marker) => (
                  <div
                    key={marker.id}
                    className="food-stop"
                    style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                    aria-label={marker.title}
                  >
                    {marker.id}
                  </div>
                ))}

              </div>
            </article>

            <div className="mt-5 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
              <article className="trail-detail-panel">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">Selected stop</p>
                    <h3 className="mt-3 font-display text-4xl text-ink">
                      {activeStop.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-stone/55 bg-white/70 px-3 py-1 text-xs uppercase tracking-[0.24em] text-olive-soft">
                    {activeStop.mood}
                  </span>
                </div>
                <p className="mt-4 text-base leading-8 text-ink-soft">
                  {activeStop.short}
                </p>
                <p className="mt-3 text-sm leading-7 text-ink-soft">{activeStop.why}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="rounded-full border border-stone/60 bg-white/70 px-4 py-2 text-sm text-ink transition hover:border-olive/35 hover:bg-white"
                  >
                    Listen
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveStop}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      savedStops.includes(activeStop.id)
                        ? 'border-olive/35 bg-olive text-white'
                        : 'border-stone/60 bg-white/70 text-ink hover:border-olive/35 hover:bg-white'
                    }`}
                  >
                    {savedStops.includes(activeStop.id) ? 'Saved' : 'Add to Itinerary'}
                  </button>
                </div>
              </article>

              <article className="trail-detail-panel">
                <p className="eyebrow">Food & drink near the trail</p>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {foodDrinkMarkers.map((marker) => (
                    <div key={marker.id} className="food-legend-row">
                      <span className="food-stop static translate-x-0 translate-y-0 shadow-none">{marker.id}</span>
                      <span>{marker.title}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" id="responsible" className="section-shell">
          <SectionHeading
            eyebrow="Visit Responsibly"
            title="Better information supports better visits."
            intro="Princetown is a small village in a sensitive moorland setting. This layer makes the destination feel cared for rather than merely promoted."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {responsibilityCards.map((card) => (
              <article key={card.title} className="panel panel-hover p-6">
                <h3 className="mt-4 font-display text-3xl text-ink">{card.title}</h3>
                <p className="mt-4 text-sm leading-7 text-ink-soft">{card.text}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="onsite" className="section-shell">
          <SectionHeading
            eyebrow="Enhance the Visit On Site"
            title="Low-impact digital tools can deepen discovery without changing the character of the village."
            intro="Each feature stays brief on the page and opens into fuller explanation when needed."
          />

          <div className="mt-10">
            <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
              {onSiteFeatures.map((feature) => (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setActiveFeature(feature.id)}
                  className={`panel p-6 text-left transition ${
                    activeFeature === feature.id
                      ? 'border-olive/40 bg-white shadow-[0_16px_34px_rgba(22,30,24,0.1)]'
                      : 'hover:-translate-y-1 hover:border-stone/60'
                  }`}
                >
                  <h3 className="mt-4 font-display text-3xl text-ink">{feature.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-ink-soft">{concise(feature.text)}</p>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal as="section" id="voices" className="section-shell">
          <SectionHeading
            eyebrow="Voices of Princetown"
            title="A reflection wall that turns feedback into part of the heritage experience."
            intro="Not every visitor remembers the same place in the same way. This space brings together reflections, impressions and small observations gathered through the journey - turning feedback into part of the story of Princetown."
          />

          <div className="voices-shell mt-10 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="panel min-h-full p-6 lg:p-8">
              <div className="flex flex-wrap gap-3">
                {reflectionPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setSelectedPrompt(prompt)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      selectedPrompt === prompt
                        ? 'border-olive/45 bg-olive text-white'
                        : 'border-stone/55 bg-white/55 text-ink hover:border-olive/30 hover:bg-white'
                    }`}
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <div className="mt-8 columns-1 gap-4 md:columns-2">
                {filteredReflections.map((reflection) => (
                  <article
                    key={reflection.id}
                    className="reflection-card mb-4 break-inside-avoid"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-stone/55 bg-white/70 px-3 py-1 text-[0.68rem] uppercase tracking-[0.25em] text-olive-soft">
                        {reflection.theme}
                      </span>
                      <span className="text-[0.68rem] uppercase tracking-[0.24em] text-olive-soft">
                        Reflection
                      </span>
                    </div>
                    <p className="mt-5 font-display text-3xl leading-tight text-ink">
                      "{reflection.text}"
                    </p>
                    <p className="mt-4 text-xs uppercase tracking-[0.24em] text-olive-soft">
                      {reflection.prompt}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="grid gap-6">
              <article className="panel p-6 lg:p-8">
                <p className="eyebrow">Why this matters</p>
                <h3 className="mt-4 font-display text-4xl text-ink">
                  A warmer, more thoughtful kind of destination listening.
                </h3>
                <p className="mt-5 text-sm leading-7 text-ink-soft">
                  The wall collects emotional insight, memorable details and
                  place-based observations. That makes it useful both as a
                  visitor engagement layer and as a soft source of destination
                  insight for future interpretation.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['Memory', 'Atmosphere', 'Heritage', 'Village Life', 'What to Keep', 'What to Improve'].map(
                    (label) => (
                      <span key={label} className="chip">
                        {label}
                      </span>
                    ),
                  )}
                </div>
              </article>

              <article className="panel p-6 lg:p-8">
                <p className="eyebrow">Add your reflection</p>
                <h3 className="mt-4 font-display text-4xl text-ink">
                  A small, human post-visit layer.
                </h3>
                <label className="mt-6 block">
                  <span className="sr-only">Add your reflection</span>
                  <textarea
                    value={reflectionText}
                    onChange={(event) => setReflectionText(event.target.value)}
                    rows="5"
                    placeholder="What stayed with you after visiting Princetown?"
                    className="min-h-40 w-full rounded-[1.6rem] border border-stone/60 bg-white/70 px-5 py-4 text-sm leading-7 text-ink shadow-inner outline-none transition placeholder:text-olive-soft/70 focus:border-olive/40 focus:ring-2 focus:ring-olive/10"
                  />
                </label>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm leading-7 text-ink-soft">
                    Prompt in focus: <span className="font-medium text-ink">{selectedPrompt}</span>
                  </p>
                  <button
                    type="button"
                    onClick={handlePostReflection}
                    className="button-primary"
                  >
                    Post Reflection
                  </button>
                </div>
                {posted ? (
                  <p className="mt-4 rounded-full border border-olive/25 bg-olive/10 px-4 py-3 text-sm text-olive">
                    Your reflection has been added to the wall.
                  </p>
                ) : null}
              </article>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" id="prison-story" className="section-shell">
          <div className="mood-panel overflow-hidden">
            <div className="grid gap-8 px-6 py-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-10">
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-white/60">
                  Reading the Prison Story
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-5xl leading-tight text-white">
                  Prison heritage is central to Princetown, but it is not the whole story.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/78">
                  This platform frames the prison as part of a wider place-based narrative, connecting incarceration to memorials, labour, religion, infrastructure and the wider village landscape.
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {prisonLayers.map((layer) => (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActivePrisonLayer(layer.id)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        activePrisonLayer === layer.id
                          ? 'border-white/30 bg-white text-ink'
                          : 'border-white/12 bg-white/6 text-white/82 hover:border-white/24 hover:bg-white/10'
                      }`}
                    >
                      {layer.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-5">
                <article className="rounded-[2rem] border border-white/12 bg-white/6 p-6">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-white/55">
                    {activeLayer.label}
                  </p>
                  <h3 className="mt-4 font-display text-4xl text-white">
                    {activeLayer.title}
                  </h3>
                  <p className="mt-5 text-base leading-8 text-white/78">
                    {activeLayer.text}
                  </p>
                </article>
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    'Prison, church, memorials and infrastructure are interpreted together, not as separate attractions.',
                    'The wider village keeps the narrative grounded in place, reflective in tone and visually legible.',
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-[1.5rem] border border-white/12 bg-white/5 p-5 text-sm leading-7 text-white/76"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </main>

      {detailModal ? (
        <div className="modal-shell" role="dialog" aria-modal="true">
          <div className="modal-backdrop" onClick={() => setDetailModal(null)} />
          <div className="modal-panel">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="eyebrow">{detailModal.eyebrow}</p>
                <h3 className="mt-4 font-display text-4xl text-ink">
                  {detailModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailModal(null)}
                className="rounded-full border border-stone/60 bg-white px-4 py-2 text-sm text-ink transition hover:border-olive/35"
              >
                Close
              </button>
            </div>
            <p className="mt-6 text-base leading-8 text-ink-soft">{detailModal.body}</p>
            {detailModal.bullets?.length ? (
              <div className="mt-6 grid gap-3">
                {detailModal.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="rounded-[1.2rem] border border-stone/55 bg-[rgba(233,229,220,0.46)] px-4 py-3 text-sm leading-7 text-ink-soft"
                  >
                    {bullet}
                  </div>
                ))}
              </div>
            ) : null}
            {detailModal.chips?.length ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {detailModal.chips.map((chip) => (
                  <span key={chip} className="chip bg-white">
                    {chip}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <footer className="border-t border-stone/55 bg-[rgba(241,237,229,0.9)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1fr_auto] lg:px-8">
          <div>
            <p className="eyebrow">Princetown Connected</p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-ink-soft">
              A concept platform exploring how digital heritage and visitor
              journey design could support sustainable tourism in Princetown.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.26em] text-olive-soft">
              Prototype for academic strategy project. Content and functions shown for illustrative purposes.
            </p>
            <p className="mt-3 text-sm text-ink-soft">
              Concept prototype by Zian Chen.
            </p>
          </div>
          <div className="flex flex-wrap items-start content-start self-start gap-3 lg:justify-end">
            {footerLinks.map((item) => (
              <a key={item.label} href={item.href} className="chip bg-white/72">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <SmartGuide
        activePrompt={guidePrompt}
        setActivePrompt={setGuidePrompt}
        open={guideOpen}
        setOpen={setGuideOpen}
      />
    </div>
  )
}

export default App

