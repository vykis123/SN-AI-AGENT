import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import userPortalHtml from '../../client/user-portal.html'

/**
 * User portal UI Page for vaccination registration
 * Accessible to users with snc_internal role for vaccination registration and management
 */
export const vaccinationUserPortal = UiPage({
    $id: Now.ID['vaccination_user_portal'],
    name: 'vaccination_user_portal',
    endpoint: 'x_872084_vaccinati_user_portal.do',
    description: 'User portal for vaccination registration accessible to users with snc_internal role',
    category: 'general',
    html: userPortalHtml,
    direct: true
})