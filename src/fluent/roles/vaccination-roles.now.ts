import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

/**
 * Admin role for the Vaccination Registry application
 */
export const vaccinationAdminRole = Role({
    name: 'x_872084_vaccinati.admin',
    description: 'Administrative role for the Vaccination Registry application with full access to manage vaccination programs and registrations',
    elevated_privilege: false,
    grantable: true
})

/**
 * User role for the Vaccination Registry application  
 */
export const vaccinationUserRole = Role({
    name: 'x_872084_vaccinati.user',
    description: 'User role for the Vaccination Registry application allowing users to register for vaccinations and view their own registrations',
    elevated_privilege: false,
    grantable: true
})