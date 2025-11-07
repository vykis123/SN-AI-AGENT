import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import adminDashboardHtml from '../../client/admin-dashboard.html'

/**
 * Admin UI Page for vaccination management dashboard
 * Provides administrative oversight of vaccination programs and registrations
 */
export const vaccinationAdminDashboard = UiPage({
    $id: Now.ID['vaccination_admin_dashboard'],
    name: 'vaccination_admin_dashboard',
    endpoint: 'x_872084_vaccinati_admin_dashboard.do',
    description: 'Administrative dashboard for vaccination program management with React interface',
    category: 'general',
    html: adminDashboardHtml,
    direct: true
})