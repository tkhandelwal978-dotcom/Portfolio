export default function SectionFallback() {
  return (
    <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-unit-2xl">
      <div className="h-8 w-48 mx-auto mb-unit-2xl rounded-lg bg-white/5 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-40 rounded-2xl bg-white/5 animate-pulse" />
        ))}
      </div>
    </div>
  )
}
