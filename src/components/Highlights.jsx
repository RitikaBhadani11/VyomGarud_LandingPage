export default function Highlights() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-dark to-primary-charcoal px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 gradient-text" style={{fontFamily: 'Montserrat'}}>
          Performance Highlights
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="text-6xl font-bold text-primary-orange mb-4">99.8%</div>
            <h3 className="text-xl font-semibold mb-2">Mission Success</h3>
            <p className="text-gray-400">Proven reliability</p>
          </div>
          <div>
            <div className="text-6xl font-bold text-primary-orange mb-4">&lt;50ms</div>
            <h3 className="text-xl font-semibold mb-2">Latency</h3>
            <p className="text-gray-400">Real-time response</p>
          </div>
          <div>
            <div className="text-6xl font-bold text-primary-orange mb-4">24/7</div>
            <h3 className="text-xl font-semibold mb-2">Operational</h3>
            <p className="text-gray-400">Always ready</p>
          </div>
        </div>
      </div>
    </section>
  )
}