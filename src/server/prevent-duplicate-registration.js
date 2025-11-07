import { gs, GlideRecord } from '@servicenow/glide'

/**
 * Prevents duplicate vaccination registrations for the same user
 * Users cannot have more than one registration with status 'pending', 'approved', or 'completed' for the same vaccination
 */
export function preventDuplicateRegistration(current, previous) {
    // Only check for duplicates on insert or when changing vaccination/user
    if (current.isNewRecord() || current.vaccination.changes() || current.user_full_name.changes()) {
        
        // Only prevent duplicates for active statuses
        const currentStatus = current.getValue('status');
        if (currentStatus === 'canceled') {
            return; // Allow canceled registrations
        }
        
        const gr = new GlideRecord('x_872084_vaccinati_registrations');
        gr.addQuery('vaccination', current.getValue('vaccination'));
        gr.addQuery('user_full_name', current.getValue('user_full_name'));
        gr.addQuery('status', 'IN', 'pending,approved,completed');
        
        // Exclude current record if updating
        if (!current.isNewRecord()) {
            gr.addQuery('sys_id', '!=', current.getValue('sys_id'));
        }
        
        gr.query();
        
        if (gr.hasNext()) {
            current.setAbortAction(true);
            gs.addErrorMessage('You already have an active registration for this vaccination. Please cancel your existing registration first.');
        }
    }
}