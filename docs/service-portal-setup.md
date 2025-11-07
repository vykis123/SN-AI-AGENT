# Service Portal Setup for Vaccination Registry

Since Service Portal components have schema limitations in Fluent API, here's how to manually create the Service Portal with the same functionality as the UI Page:

## Manual Service Portal Setup Steps

### 1. Create Service Portal
1. Navigate to **Service Portal > Portals**
2. Click **New** to create a new portal
3. Fill in the details:
   - **URL Suffix**: `vaccination`
   - **Title**: `Vaccination Registry Portal`
   - **Homepage**: `vaccination_home` (we'll create this)
   - **Theme**: Use default or create custom theme

### 2. Create Service Portal Page
1. Navigate to **Service Portal > Pages**
2. Click **New** to create a new page
3. Fill in the details:
   - **Page ID**: `vaccination_home`
   - **Title**: `Vaccination Registry`
   - **Short Description**: `Vaccination registration and management portal`
   - **Roles**: `snc_internal`

### 3. Create Service Portal Widget

#### Widget Definition:
- **Widget ID**: `vaccination-registration-widget`
- **Widget Name**: `Vaccination Registration Widget`
- **Description**: `Widget for vaccination registration and management`

#### Widget HTML Template:
```html
<!-- Copy from src/server/service-portal/vaccination-widget.html -->
<div class="vaccination-portal-widget">
  <!-- Header Section -->
  <div class="portal-header text-center" ng-if="data.hasAccess">
    <h1 class="portal-title">Vaccination Registry Portal</h1>
    <p class="portal-subtitle">Register for vaccination programs and manage your appointments</p>
    <div class="user-welcome">
      <p>Welcome, <strong>{{data.currentUser.name}}</strong></p>
    </div>
  </div>

  <!-- Access Denied -->
  <div class="alert alert-danger" ng-if="!data.hasAccess">
    <h4>Access Denied</h4>
    <p>You need the 'snc_internal' role to access the vaccination portal.</p>
  </div>

  <!-- Quick Stats -->
  <div class="vaccination-stats row" ng-if="data.hasAccess">
    <div class="col-md-6">
      <div class="stat-card">
        <div class="stat-number">{{data.totalVaccinations}}</div>
        <div class="stat-label">Available Programs</div>
      </div>
    </div>
    <div class="col-md-6">
      <div class="stat-card">
        <div class="stat-number">{{data.userRegistrations}}</div>
        <div class="stat-label">Your Registrations</div>
      </div>
    </div>
  </div>

  <!-- Embedded UI Page -->
  <div class="embedded-ui-page" ng-if="data.hasAccess">
    <div class="ui-page-container">
      <iframe 
        src="{{data.uiPageUrl}}" 
        class="vaccination-ui-page-iframe"
        frameborder="0"
        scrolling="no">
      </iframe>
    </div>
  </div>

  <!-- Fallback Link -->
  <div class="fallback-link text-center" ng-if="data.hasAccess">
    <p>Having trouble with the embedded view?</p>
    <a href="{{data.uiPageUrl}}" target="_blank" class="btn btn-primary">
      Open in New Window
    </a>
  </div>
</div>
```

#### Widget Server Script:
```javascript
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
```

#### Widget CSS:
```css
/* Service Portal Widget CSS for Vaccination Registration */
.vaccination-portal-widget {
  padding: 20px;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #228B22 100%);
  min-height: 100vh;
  color: white;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.portal-header {
  margin-bottom: 30px;
  padding: 25px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 15px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.portal-title {
  font-size: 2.2rem;
  margin: 0 0 10px 0;
  background: linear-gradient(45deg, #ffffff, #90EE90);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 700;
}

.portal-subtitle {
  font-size: 1rem;
  opacity: 0.9;
  margin: 0 0 15px 0;
}

.user-welcome p {
  margin: 0;
  font-size: 1.1rem;
  color: #90EE90;
}

.vaccination-stats {
  margin-bottom: 30px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(5px);
  margin-bottom: 15px;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: bold;
  color: #90EE90;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
}

.ui-page-container {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 20px;
}

.vaccination-ui-page-iframe {
  width: 100%;
  min-height: 800px;
  border-radius: 10px;
  background: white;
}

.fallback-link {
  margin-top: 20px;
}

.fallback-link p {
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 10px;
}

.alert-danger {
  background: rgba(220, 53, 69, 0.2);
  border: 1px solid rgba(220, 53, 69, 0.3);
  color: #ffcccc;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 20px;
}

.btn-primary {
  background: linear-gradient(45deg, #228B22, #32CD32);
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  color: white;
  text-decoration: none;
  display: inline-block;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: linear-gradient(45deg, #32CD32, #228B22);
  transform: translateY(-2px);
  color: white;
  text-decoration: none;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .portal-title {
    font-size: 1.8rem;
  }
  
  .vaccination-ui-page-iframe {
    min-height: 600px;
  }
  
  .vaccination-portal-widget {
    padding: 15px;
  }
}
```

### 4. Add Widget to Page
1. Go back to your created page (`vaccination_home`)
2. Click **Page Designer**
3. Add the widget you created to the page
4. Save the page

### 5. Access the Service Portal
Once configured, your Service Portal will be available at:
`https://[your-instance].service-now.com/vaccination`

## Alternative: Direct UI Page Access
Since the core functionality is already working perfectly in the UI Page, users can access it directly:
- **User Portal**: https://dev323326.service-now.com/x_872084_vaccinati_user_portal.do
- **Admin Dashboard**: https://dev323326.service-now.com/x_872084_vaccinati_admin_dashboard.do

## Summary
The Service Portal setup embeds the existing React UI Page into a Service Portal widget, providing:
- ✅ Same vaccination registration functionality
- ✅ User welcome and statistics
- ✅ Role-based access control
- ✅ Matching green gradient theme
- ✅ Responsive design
- ✅ Fallback to direct UI Page access