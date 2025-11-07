import '@servicenow/sdk/global'
import { Table, ReferenceColumn, DateTimeColumn, StringColumn } from '@servicenow/sdk/core'

/**
 * Table to store user registrations for vaccinations
 */
export const x_872084_vaccinati_registrations = Table({
    name: 'x_872084_vaccinati_registrations',
    label: 'Vaccination Registrations',
    schema: {
        user_full_name: ReferenceColumn({
            label: 'User Full Name',
            mandatory: true,
            referenceTable: 'sys_user'
        }),
        registration_date: DateTimeColumn({
            label: 'Registration Date',
            mandatory: true
        }),
        vaccination: ReferenceColumn({
            label: 'Vaccination',
            mandatory: true,
            referenceTable: 'x_872084_vaccinati_vaccinations'
        }),
        status: StringColumn({
            label: 'Status',
            mandatory: true,
            choices: {
                approved: { label: 'Approved', sequence: 0 },
                canceled: { label: 'Canceled', sequence: 1 },
                pending: { label: 'Pending', sequence: 2 },
                completed: { label: 'Completed', sequence: 3 }
            },
            dropdown: 'dropdown_with_none',
            default: 'pending'
        })
    },
    display: 'user_full_name',
    allow_web_service_access: true,
    actions: ['create', 'read', 'update', 'delete']
})