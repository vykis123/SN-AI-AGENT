import '@servicenow/sdk/global'
import { Table, StringColumn, DateColumn, IntegerColumn } from '@servicenow/sdk/core'

/**
 * Table to store all available vaccination programs/schedules
 */
export const x_872084_vaccinati_vaccinations = Table({
    name: 'x_872084_vaccinati_vaccinations',
    label: 'Vaccinations',
    schema: {
        vaccine_name: StringColumn({
            label: 'Name of Vaccine',
            mandatory: true,
            maxLength: 100
        }),
        vaccination_start_date: DateColumn({
            label: 'Vaccination Start Date',
            mandatory: true
        }),
        vaccination_end_date: DateColumn({
            label: 'Vaccination End Date',
            mandatory: true
        }),
        available_seats: IntegerColumn({
            label: 'Available Seats',
            mandatory: true,
            min: 0
        }),
        city: StringColumn({
            label: 'City of Vaccination',
            maxLength: 80
        })
    },
    display: 'vaccine_name',
    allow_web_service_access: true,
    actions: ['create', 'read', 'update', 'delete']
})