/**
 * Main component for displaying call analytics charts.
 * 
 * This component will render the Call Duration Analysis and
 * Sad Path Analysis charts with interactive editing capabilities.
 */

import CallDurationChart from './CallDurationChart'
import SadPathChart from './SadPathChart'

const CallAnalytics = () => {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-6 py-16 max-w-7xl">
        <div className="mb-16 text-center lg:text-left">
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg">
            <span className="text-sm font-bold text-white uppercase tracking-wider">
              ✨ Voice AI Analytics
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-6 tracking-tight drop-shadow-2xl">
            Call Analytics Dashboard
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto lg:mx-0 leading-relaxed font-light">
            Analyze call duration patterns and identify common failure points with real-time insights
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <CallDurationChart />
          <SadPathChart />
        </div>
      </div>
    </div>
  )
}

export default CallAnalytics

