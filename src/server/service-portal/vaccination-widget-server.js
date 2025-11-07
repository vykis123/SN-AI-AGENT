/**
 * Service Portal widget server script for vaccination registration
 * This widget embeds the existing React UI Page functionality
 */

(function() {
  // Server-side script for the vaccination registration widget
  
  // Get current user information
  data.currentUser = {
    name: gs.getUserDisplayName(),
    userName: gs.getUserName(),
    userID: gs.getUserID()
  };
  
  // Set the UI Page URL for embedding
  data.uiPageUrl = gs.getProperty('glide.servlet.uri') + 'x_872084_vaccinati_user_portal.do';
  
  // Check if user has proper roles
  data.hasAccess = gs.hasRole('snc_internal') || gs.hasRole('admin');
  
  // Get vaccination statistics for display
  var vaccinationGr = new GlideRecord('x_872084_vaccinati_vaccinations');
  vaccinationGr.query();
  data.totalVaccinations = vaccinationGr.getRowCount();
  
  var registrationGr = new GlideRecord('x_872084_vaccinati_registrations');
  registrationGr.addQuery('user_full_name', gs.getUserID());
  registrationGr.query();
  data.userRegistrations = registrationGr.getRowCount();
})();