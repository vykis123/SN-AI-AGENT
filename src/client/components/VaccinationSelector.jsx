import React from 'react';
import './VaccinationSelector.css';

export default function VaccinationSelector({ vaccinations, selectedVaccination, onVaccinationSelect }) {
  const handleSelectionChange = (e) => {
    const vaccinationId = e.target.value;
    if (vaccinationId === '') {
      onVaccinationSelect(null);
    } else {
      const vaccination = vaccinations.find(v => {
        const sysId = typeof v.sys_id === 'object' ? v.sys_id.value : v.sys_id;
        return sysId === vaccinationId;
      });
      onVaccinationSelect(vaccination);
    }
  };

  const selectedId = selectedVaccination ? 
    (typeof selectedVaccination.sys_id === 'object' ? 
      selectedVaccination.sys_id.value : 
      selectedVaccination.sys_id) : '';

  return (
    <div className="vaccination-selector">
      <h2>Available Vaccinations</h2>
      <div className="selector-container">
        <label htmlFor="vaccination-select" className="selector-label">
          Select a vaccination program to view details:
        </label>
        <select 
          id="vaccination-select"
          className="vaccination-dropdown"
          value={selectedId}
          onChange={handleSelectionChange}
        >
          <option value="">-- Select a vaccination --</option>
          {vaccinations.map(vaccination => {
            const sysId = typeof vaccination.sys_id === 'object' ? 
              vaccination.sys_id.value : vaccination.sys_id;
            const vaccineName = typeof vaccination.vaccine_name === 'object' ?
              vaccination.vaccine_name.display_value : vaccination.vaccine_name;
            
            return (
              <option key={sysId} value={sysId}>
                {vaccineName}
              </option>
            );
          })}
        </select>
      </div>
    </div>
  );
}