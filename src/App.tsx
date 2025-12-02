import './App.css';
import CityDetails from './components/CityDetails';
import CityDescription from './components/CityDescription';
import { CityInfo } from './types';

function App() {
  const cityInfo: CityInfo = {
    name: 'Нью-Йорк',
    country: 'США',
    founded: 1624,
    population: 8336817,
    area: 783.8
  };

  return (
    <div className="app">
      <main className="main-content">
        <CityDetails city={cityInfo} />
        <CityDescription />
      </main>
    </div>
  );
}

export default App;
