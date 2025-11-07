import React from 'react';
import './VaccinationDetails.css';

export default function VaccinationDetails({ vaccination, registrationCount }) {
  // Extract display values from ServiceNow objects
  const vaccineName = typeof vaccination.vaccine_name === 'object' ?
    vaccination.vaccine_name.display_value : vaccination.vaccine_name;
  
  const city = typeof vaccination.city === 'object' ?
    vaccination.city.display_value : vaccination.city;
  
  const availableSeats = typeof vaccination.available_seats === 'object' ?
    vaccination.available_seats.display_value : vaccination.available_seats;
  
  const startDate = typeof vaccination.vaccination_start_date === 'object' ?
    vaccination.vaccination_start_date.display_value : vaccination.vaccination_start_date;
  
  const endDate = typeof vaccination.vaccination_end_date === 'object' ?
    vaccination.vaccination_end_date.display_value : vaccination.vaccination_end_date;

  const remainingSeats = Math.max(0, Number(availableSeats) - registrationCount);

  return (
    <div className="vaccination-details">
      <h2>Vaccination Details</h2>
      <div className="details-card">
        <div className="detail-row">
          <span className="detail-label">Vaccination Name:</span>
          <span className="detail-value">{vaccineName}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">City:</span>
          <span className="detail-value">{city || 'Not specified'}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Available Seats:</span>
          <span className="detail-value">{availableSeats}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Total Registered Users:</span>
          <span className="detail-value registration-count">{registrationCount}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Remaining Seats:</span>
          <span className={`detail-value ${remainingSeats === 0 ? 'fully-booked' : 'available'}`}>
            {remainingSeats}
          </span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Program Duration:</span>
          <span className="detail-value">{startDate} - {endDate}</span>
        </div>
      </div>
    </div>
  );
}