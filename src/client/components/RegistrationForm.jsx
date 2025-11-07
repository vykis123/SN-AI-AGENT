import React, { useState } from 'react';
import './RegistrationForm.css';

export default function RegistrationForm({ vaccinations, userRegistrations, onSubmit }) {
  const [selectedVaccination, setSelectedVaccination] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Get vaccination IDs that user already has active registrations for
  const activeRegistrations = userRegistrations
    .filter(reg => {
      const status = typeof reg.status === 'object' ? reg.status.value : reg.status;
      return status !== 'canceled';
    })
    .map(reg => {
      const vaccinationId = typeof reg.vaccination === 'object' ? reg.vaccination.value : reg.vaccination;
      return vaccinationId;
    });

  // Filter out vaccinations the user already has active registrations for
  const availableVaccinations = vaccinations.filter(vaccination => {
    const sysId = typeof vaccination.sys_id === 'object' ? vaccination.sys_id.value : vaccination.sys_id;
    return !activeRegistrations.includes(sysId);
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedVaccination) return;

    setSubmitting(true);
    try {
      await onSubmit(selectedVaccination);
      setSelectedVaccination(''); // Reset form
    } finally {
      setSubmitting(false);
    }
  };

  const selectedVaccinationData = availableVaccinations.find(v => {
    const sysId = typeof v.sys_id === 'object' ? v.sys_id.value : v.sys_id;
    return sysId === selectedVaccination;
  });

  return (
    <div className="registration-form-container">
      <h2>Register for Vaccination</h2>
      
      {availableVaccinations.length === 0 ? (
        <div className="no-vaccinations">
          <p>No vaccinations available for registration at this time, or you have already registered for all available programs.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-group">
            <label htmlFor="vaccination-select" className="form-label">
              Select Vaccination Program <span className="required">*</span>
            </label>
            <select
              id="vaccination-select"
              value={selectedVaccination}
              onChange={(e) => setSelectedVaccination(e.target.value)}
              className="form-select"
              required
            >
              <option value="">-- Choose a vaccination program --</option>
              {availableVaccinations.map(vaccination => {
                const sysId = typeof vaccination.sys_id === 'object' ? vaccination.sys_id.value : vaccination.sys_id;
                const name = typeof vaccination.vaccine_name === 'object' ? vaccination.vaccine_name.display_value : vaccination.vaccine_name;
                const city = typeof vaccination.city === 'object' ? vaccination.city.display_value : vaccination.city;
                const startDate = typeof vaccination.vaccination_start_date === 'object' ? vaccination.vaccination_start_date.display_value : vaccination.vaccination_start_date;
                
                return (
                  <option key={sysId} value={sysId}>
                    {name} - {city} (Starting: {startDate})
                  </option>
                );
              })}
            </select>
          </div>

          {selectedVaccinationData && (
            <div className="vaccination-preview">
              <h3>Vaccination Details</h3>
              <div className="preview-details">
                <div className="preview-row">
                  <span className="preview-label">Vaccine:</span>
                  <span className="preview-value">
                    {typeof selectedVaccinationData.vaccine_name === 'object' ? 
                      selectedVaccinationData.vaccine_name.display_value : 
                      selectedVaccinationData.vaccine_name}
                  </span>
                </div>
                <div className="preview-row">
                  <span className="preview-label">Location:</span>
                  <span className="preview-value">
                    {typeof selectedVaccinationData.city === 'object' ? 
                      selectedVaccinationData.city.display_value : 
                      selectedVaccinationData.city || 'Not specified'}
                  </span>
                </div>
                <div className="preview-row">
                  <span className="preview-label">Program Duration:</span>
                  <span className="preview-value">
                    {typeof selectedVaccinationData.vaccination_start_date === 'object' ? 
                      selectedVaccinationData.vaccination_start_date.display_value : 
                      selectedVaccinationData.vaccination_start_date} - {' '}
                    {typeof selectedVaccinationData.vaccination_end_date === 'object' ? 
                      selectedVaccinationData.vaccination_end_date.display_value : 
                      selectedVaccinationData.vaccination_end_date}
                  </span>
                </div>
                <div className="preview-row">
                  <span className="preview-label">Available Seats:</span>
                  <span className="preview-value">
                    {typeof selectedVaccinationData.available_seats === 'object' ? 
                      selectedVaccinationData.available_seats.display_value : 
                      selectedVaccinationData.available_seats}
                  </span>
                </div>
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="submit-button"
            disabled={submitting || !selectedVaccination}
          >
            {submitting ? 'Submitting...' : 'Register for Vaccination'}
          </button>
        </form>
      )}
    </div>
  );
}