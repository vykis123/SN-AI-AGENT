import React, { useState, useEffect, useMemo } from 'react';
import { VaccinationService } from './services/VaccinationService.js';
import VaccinationSelector from './components/VaccinationSelector.jsx';
import VaccinationDetails from './components/VaccinationDetails.jsx';
import './dashboard.css';

export default function AdminDashboard() {
  const service = useMemo(() => new VaccinationService(), []);
  const [vaccinations, setVaccinations] = useState([]);
  const [selectedVaccination, setSelectedVaccination] = useState(null);
  const [registrationCount, setRegistrationCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadVaccinations();
  }, [service]);

  const loadVaccinations = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await service.getVaccinations();
      setVaccinations(data);
    } catch (err) {
      setError(`Failed to load vaccinations: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleVaccinationSelect = async (vaccination) => {
    setSelectedVaccination(vaccination);
    if (vaccination) {
      try {
        const vaccinationId = typeof vaccination.sys_id === 'object' ? 
          vaccination.sys_id.value : vaccination.sys_id;
        const count = await service.getRegistrationCount(vaccinationId);
        setRegistrationCount(count);
      } catch (err) {
        console.error('Error loading registration count:', err);
        setRegistrationCount(0);
      }
    } else {
      setRegistrationCount(0);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading vaccination data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error">{error}</div>
        <button onClick={loadVaccinations} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Vaccination Admin Dashboard</h1>
        <p>Monitor and manage vaccination programs</p>
      </header>

      <main className="dashboard-content">
        <div className="dashboard-section">
          <VaccinationSelector
            vaccinations={vaccinations}
            selectedVaccination={selectedVaccination}
            onVaccinationSelect={handleVaccinationSelect}
          />
        </div>

        {selectedVaccination && (
          <div className="dashboard-section">
            <VaccinationDetails
              vaccination={selectedVaccination}
              registrationCount={registrationCount}
            />
          </div>
        )}
      </main>
    </div>
  );
}