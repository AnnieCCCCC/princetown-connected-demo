const promptResponses = {
  oneDay:
    'For a one-day visit, start with the Visitor Centre area, follow the heritage core of the Ball & Chain Trail, visit the Prison Museum, and build in time for a village stop for food and reflection.',
  heritage:
    'Choose the heritage route linking the Visitor Centre, church, entrance arch, mass graves and museum. It keeps the story coherent while remaining manageable on foot.',
  weather:
    'If conditions are poor, stay close to the village core, use shorter return loops, and prioritise indoor or sheltered interpretation points such as the museum and church.',
  food:
    'Near the trail, build in stops such as The Plume of Feathers, Fox Tor Cafe, Dewerstone Coffee, the Old Police Station Cafe, or village food-and-drink essentials shown in the planner.',
  miss:
    'Do not miss the relationship between the prison, the memorial sites, the church and the wider moor. The value of Princetown is in how those layers connect rather than any single attraction.',
}

const prompts = [
  { id: 'oneDay', label: 'What can I do in one day?' },
  { id: 'heritage', label: 'Show me a heritage route' },
  { id: 'weather', label: 'Is this suitable in poor weather?' },
  { id: 'food', label: 'Where can I eat near the trail?' },
  { id: 'miss', label: 'What should I not miss?' },
]

function SmartGuide({ activePrompt, setActivePrompt, open, setOpen }) {
  return (
    <aside
      className={`fixed bottom-5 right-5 z-50 ${
        open ? 'w-[calc(100%-2rem)] max-w-sm' : 'w-auto max-w-[12rem]'
      }`}
    >
      <div className="overflow-hidden rounded-[1.75rem] border border-white/45 bg-[rgba(24,31,27,0.9)] text-white shadow-[0_24px_80px_rgba(13,21,16,0.35)] backdrop-blur xl:max-w-sm">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className={`flex w-full items-center justify-between text-left ${
            open ? 'px-5 py-4' : 'gap-3 px-4 py-3'
          }`}
          aria-expanded={open}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/55">
              Smart Guide
            </p>
            {open ? (
              <p className="mt-1 text-sm text-white/80">
                Ask a quick question to shape your visit.
              </p>
            ) : null}
          </div>
          <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/75">
            {open ? 'Hide' : 'Open'}
          </span>
        </button>

        {open ? (
          <div className="space-y-4 border-t border-white/10 px-5 py-5">
            <div className="flex flex-wrap gap-2">
              {prompts.map((prompt) => (
                <button
                  key={prompt.id}
                  type="button"
                  onClick={() => setActivePrompt(prompt.id)}
                  className={`rounded-full border px-3 py-2 text-left text-xs transition ${
                    activePrompt === prompt.id
                      ? 'border-white/30 bg-white text-ink'
                      : 'border-white/15 bg-white/5 text-white/82 hover:border-white/25 hover:bg-white/10'
                  }`}
                >
                  {prompt.label}
                </button>
              ))}
            </div>
            <div className="rounded-[1.4rem] border border-white/10 bg-white/6 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-white/45">
                Suggested answer
              </p>
              <p className="mt-3 text-sm leading-6 text-white/84">
                {promptResponses[activePrompt]}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  )
}

export default SmartGuide
