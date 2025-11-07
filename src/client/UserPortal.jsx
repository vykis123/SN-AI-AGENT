import React, { useState, useEffect, useMemo } from 'react';
import { UserVaccinationService } from './services/UserVaccinationService.js';
import RegistrationForm from './components/RegistrationForm.jsx';
import UserRegistrationList from './components/UserRegistrationList.jsx';
import './user-portal.css';

export default function UserPortal() {
  const service = useMemo(() => new UserVaccinationService(), []);
  const [vaccinations, setVaccinations] = useState([]);
  const [userRegistrations, setUserRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    loadData();
  }, [service]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [vaccinationsData, registrationsData] = await Promise.all([
        service.getAvailableVaccinations(),
        service.getUserRegistrations()
      ]);
      setVaccinations(vaccinationsData);
      setUserRegistrations(registrationsData);
    } catch (err) {
      setError(`Failed to load data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleRegistrationSubmit = async (vaccinationId) => {
    try {
      setError(null);
      setSuccessMessage('');
      await service.registerForVaccination(vaccinationId);
      setSuccessMessage('Registration submitted successfully! Your registration is pending approval.');
      
      // Refresh user registrations to show the new one
      const updatedRegistrations = await service.getUserRegistrations();
      setUserRegistrations(updatedRegistrations);
    } catch (err) {
      setError(`Registration failed: ${err.message}`);
    }
  };

  const handleCancelRegistration = async (registrationId) => {
    try {
      setError(null);
      setSuccessMessage('');
      await service.cancelRegistration(registrationId);
      setSuccessMessage('Registration canceled successfully.');
      
      // Refresh user registrations to show the updated status
      const updatedRegistrations = await service.getUserRegistrations();
      setUserRegistrations(updatedRegistrations);
    } catch (err) {
      setError(`Failed to cancel registration: ${err.message}`);
    }
  };

  if (loading) {
    return (
      <div className="portal-container">
        <div className="loading">Loading vaccination portal...</div>
      </div>
    );
  }

  return (
    <div className="portal-container">
      <header className="portal-header">
        <h1>Vaccination Registration Portal</h1>
        <p>Register for vaccination programs and manage your appointments</p>
      </header>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="alert alert-success">
          {successMessage}
        </div>
      )}

      <main className="portal-content">
        <section className="portal-section registration-form-section">
          <RegistrationForm
            vaccinations={vaccinations}
            userRegistrations={userRegistrations}
            onSubmit={handleRegistrationSubmit}
          />
        </section>

        <section className="portal-section registration-list-section">
          <UserRegistrationList
            registrations={userRegistrations}
            onCancel={handleCancelRegistration}
          />
        </section>
      </main>
    </div>
  );
}