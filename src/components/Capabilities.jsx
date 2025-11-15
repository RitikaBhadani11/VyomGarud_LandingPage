export default function Capabilities() {
  const capabilities = [
    { title: "Tactical Surveillance", description: "Real-time intelligence missions", icon: "🛰️" },
    { title: "Autonomous Swarm", description: "Multi-drone operations", icon: "🐝" },
    { title: "Heavy-lift Cargo", description: "Logistics support", icon: "🚁" },
    { title: "Counter-UAV Systems", description: "Threat neutralization", icon: "🛡️" }
  ]

  return (
    <section className="py-20 bg-primary-charcoal px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text" style={{fontFamily: 'Montserrat'}}>
          Advanced Capabilities
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((item, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-900 to-primary-dark p-6 rounded-xl border border-gray-800 text-center">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-3" style={{fontFamily: 'Montserrat'}}>{item.title}</h3>
              <p className="text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}