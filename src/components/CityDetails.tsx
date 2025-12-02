import { CityInfo } from '../types';

interface CityDetailsProps {
  city: CityInfo;
}

const CityDetails = ({ city }: CityDetailsProps) => {
  return (
    <div className="city-card city-header-card">
      <h1 className="city-title">🗽 {city.name}</h1>
      <p className="city-subtitle">The Big Apple - найбільше місто США</p>
      
      <div className="info-grid">
        <div className="info-item">
          <span className="label">Країна:</span>
          <span className="value">{city.country}</span>
        </div>
        <div className="info-item">
          <span className="label">Рік заснування:</span>
          <span className="value">{city.founded}</span>
        </div>
        <div className="info-item">
          <span className="label">Населення:</span>
          <span className="value">{city.population.toLocaleString('en-US')} чол.</span>
        </div>
        <div className="info-item">
          <span className="label">Площа:</span>
          <span className="value">{city.area} км²</span>
        </div>
      </div>
    </div>
  );
};

export default CityDetails;
