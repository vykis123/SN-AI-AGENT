import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

/**
 * Sample vaccination programs for testing
 */

// COVID-19 Vaccination Program
export const covidVaccination = Record({
    $id: Now.ID['covid_vaccination_sample'],
    table: 'x_872084_vaccinati_vaccinations',
    data: {
        vaccine_name: 'COVID-19 mRNA Vaccine',
        vaccination_start_date: '2024-01-15',
        vaccination_end_date: '2024-12-31',
        available_seats: 100,
        city: 'New York'
    }
})

// Influenza Vaccination Program
export const fluVaccination = Record({
    $id: Now.ID['flu_vaccination_sample'],
    table: 'x_872084_vaccinati_vaccinations',
    data: {
        vaccine_name: 'Seasonal Influenza Vaccine',
        vaccination_start_date: '2024-09-01',
        vaccination_end_date: '2024-11-30',
        available_seats: 75,
        city: 'Los Angeles'
    }
})

// Hepatitis B Vaccination Program
export const hepatitisBVaccination = Record({
    $id: Now.ID['hepatitis_b_vaccination_sample'],
    table: 'x_872084_vaccinati_vaccinations',
    data: {
        vaccine_name: 'Hepatitis B Vaccine',
        vaccination_start_date: '2024-02-01',
        vaccination_end_date: '2024-08-31',
        available_seats: 50,
        city: 'Chicago'
    }
})

// Measles, Mumps, Rubella (MMR) Vaccination Program
export const mmrVaccination = Record({
    $id: Now.ID['mmr_vaccination_sample'],
    table: 'x_872084_vaccinati_vaccinations',
    data: {
        vaccine_name: 'MMR (Measles, Mumps, Rubella) Vaccine',
        vaccination_start_date: '2024-03-01',
        vaccination_end_date: '2024-10-31',
        available_seats: 60,
        city: 'Houston'
    }
})

// Tetanus Vaccination Program
export const tetanusVaccination = Record({
    $id: Now.ID['tetanus_vaccination_sample'],
    table: 'x_872084_vaccinati_vaccinations',
    data: {
        vaccine_name: 'Tetanus Booster Vaccine',
        vaccination_start_date: '2024-01-01',
        vaccination_end_date: '2024-12-31',
        available_seats: 80,
        city: 'Phoenix'
    }
})