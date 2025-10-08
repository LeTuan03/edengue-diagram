import { BarChart } from './components/BarChart';
import { PolarChart } from './components/PolarChart';
import { AreaChart } from './components/AreaChart';
import { LineChart } from './components/LineChart';
import LineAdvance from './components/LineAdvance';

function App() {
  return (
    <div className="min-h-screen p-8">
        <div className="grid grid-cols-3 gap-8">
          <div className="rounded-lg p-6 shadow-xl">
            <BarChart />
          </div>

          <div className="rounded-lg p-6 shadow-xl">
            <PolarChart />
          </div>

          <div className="rounded-lg p-6 shadow-xl">
            <AreaChart />
          </div>

          <div className="rounded-lg p-6 shadow-xl">
            <LineChart />
          </div>
          <div className="rounded-lg p-6 shadow-xl">
            <LineAdvance />
          </div>
      </div>
    </div>
  );
}

export default App;
