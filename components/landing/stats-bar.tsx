const stats = [
  { value: '<₹1', label: 'Cost per registration', sublabel: 'via MATIC gas fees' },
  { value: '3 sec', label: 'Verification time', sublabel: 'end-to-end' },
  { value: '7', label: 'Sectors covered', sublabel: 'education to banking' },
  { value: '100%', label: 'Tamper detection', sublabel: 'cryptographically enforced' },
]

export default function StatsBar() {
  return (
    <section className="bg-[#1A3A5C] dark:bg-card" aria-label="Platform statistics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="flex flex-col items-center text-center p-4"
            >
              <span className="text-4xl sm:text-5xl font-bold text-primary mb-1 tracking-tight">
                {stat.value}
              </span>
              <span className="text-sm font-semibold text-white dark:text-foreground mb-0.5">{stat.label}</span>
              <span className="text-xs text-[#C8D4E3]/70 dark:text-muted-foreground">{stat.sublabel}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
