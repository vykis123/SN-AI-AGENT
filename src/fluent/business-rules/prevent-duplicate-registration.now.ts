import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { preventDuplicateRegistration } from '../../server/prevent-duplicate-registration.js'

/**
 * Business rule to prevent duplicate vaccination registrations
 * Prevents users from having multiple active registrations for the same vaccination
 */
BusinessRule({
    $id: Now.ID['prevent_duplicate_registration'],
    name: 'Prevent Duplicate Vaccination Registration',
    table: 'x_872084_vaccinati_registrations',
    when: 'before',
    action: ['insert', 'update'],
    script: preventDuplicateRegistration,
    order: 100,
    active: true,
    description: 'Prevents users from having multiple active reservations for the same vaccination'
})