import React, { useState, useMemo } from 'react';
import './UserRegistrationList.css';

export default function UserRegistrationList({ registrations, onCancel }) {
  const [statusFilter, setStatusFilter] = useState('all'); // default show all

  const getStatusClass = (status) => {
    const statusValue = typeof status === 'object' ? status.value : status;
    switch (statusValue) {
      case 'approved': return 'status-approved';
      case 'pending': return 'status-pending';
      case 'completed': return 'status-completed';
      case 'canceled': return 'status-canceled';
      default: return '';
    }
  };

  const getStatusDisplay = (status) => {
    return typeof status === 'object' ? status.display_value : status;
  };

  const getStatusValue = (status) => {
    return typeof status === 'object' ? status.value : status;
  };

  const canCancel = (registration) => {
    const status = typeof registration.status === 'object' ? registration.status.value : registration.status;
    return status === 'pending' || status === 'approved';
  };

  // Get unique statuses from registrations for filter options
  const availableStatuses = useMemo(() => {
    const statuses = registrations.map(reg => ({
      value: getStatusValue(reg.status),
      display: getStatusDisplay(reg.status)
    }));
    
    // Remove duplicates and sort by priority
    const uniqueStatuses = statuses.filter((status, index, self) => 
      index === self.findIndex(s => s.value === status.value)
    );
    
    // Sort statuses by priority: pending, approved, completed, canceled
    const statusOrder = { 'pending': 1, 'approved': 2, 'completed': 3, 'canceled': 4 };
    
    return uniqueStatuses.sort((a, b) => 
      (statusOrder[a.value] || 5) - (statusOrder[b.value] || 5)
    );
  }, [registrations]);

  // Filter registrations based on selected status
  const filteredRegistrations = useMemo(() => {
    if (statusFilter === 'all') {
      return registrations;
    }
    
    return registrations.filter(registration => {
      const status = getStatusValue(registration.status);
      return status === statusFilter;
    });
  }, [registrations, statusFilter]);

  const handleStatusFilterChange = (event) => {
    setStatusFilter(event.target.value);
  };

  if (registrations.length === 0) {
    return (
      <div className="registration-list-container">
        <h2>Your Vaccination Registrations</h2>
        <div className="no-registrations">
          <p>You haven't registered for any vaccinations yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="registration-list-container">
      <div className="registration-list-header">
        <h2>Your Vaccination Registrations</h2>
        <div className="filter-controls">
          <label htmlFor="status-filter-select" className="filter-label">
            Status:
          </label>
          <select 
            id="status-filter-select"
            value={statusFilter} 
            onChange={handleStatusFilterChange}
            className="status-filter-select"
          >
            <option value="all">All ({registrations.length})</option>
            {availableStatuses.map(status => {
              const count = registrations.filter(reg => 
                getStatusValue(reg.status) === status.value
              ).length;
              return (
                <option key={status.value} value={status.value}>
                  {status.display} ({count})
                </option>
              );
            })}
          </select>
        </div>
      </div>
      
      {filteredRegistrations.length === 0 ? (
        <div className="no-registrations">
          <p>No registrations found with status "{availableStatuses.find(s => s.value === statusFilter)?.display}".</p>
        </div>
      ) : (
        <div className="registration-list">
          {filteredRegistrations.map(registration => {
            const sysId = typeof registration.sys_id === 'object' ? registration.sys_id.value : registration.sys_id;
            
            // Extract vaccination name using dot notation field
            const vaccineName = registration['vaccination.vaccine_name'] ? 
              (typeof registration['vaccination.vaccine_name'] === 'object' ? 
                registration['vaccination.vaccine_name'].display_value : 
                registration['vaccination.vaccine_name']) :
              'Unknown Vaccine';
            
            // Extract city using dot notation field
            const city = registration['vaccination.city'] ? 
              (typeof registration['vaccination.city'] === 'object' ? 
                registration['vaccination.city'].display_value : 
                registration['vaccination.city']) :
              'Location not specified';
            
            // Extract registration date
            const registrationDate = typeof registration.registration_date === 'object' ? 
              registration.registration_date.display_value : 
              registration.registration_date;
            
            // Extract start date using dot notation field
            const startDate = registration['vaccination.vaccination_start_date'] ? 
              (typeof registration['vaccination.vaccination_start_date'] === 'object' ? 
                registration['vaccination.vaccination_start_date'].display_value : 
                registration['vaccination.vaccination_start_date']) :
              'Date not available';
            
            // Extract end date using dot notation field
            const endDate = registration['vaccination.vaccination_end_date'] ? 
              (typeof registration['vaccination.vaccination_end_date'] === 'object' ? 
                registration['vaccination.vaccination_end_date'].display_value : 
                registration['vaccination.vaccination_end_date']) :
              'Date not available';

            return (
              <div key={sysId} className="registration-card">
                <div className="registration-header">
                  <h3 className="vaccination-name">{vaccineName}</h3>
                  <span className={`status-badge ${getStatusClass(registration.status)}`}>
                    {getStatusDisplay(registration.status)}
                  </span>
                </div>
                
                <div className="registration-details">
                  <div className="detail-row">
                    <span className="detail-label">Location:</span>
                    <span className="detail-value">{city}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Registered:</span>
                    <span className="detail-value">{registrationDate}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Program Duration:</span>
                    <span className="detail-value">{startDate} - {endDate}</span>
                  </div>
                </div>
                
                {canCancel(registration) && (
                  <div className="registration-actions">
                    <button 
                      className="cancel-button"
                      onClick={() => onCancel(sysId)}
                    >
                      Cancel Registration
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}