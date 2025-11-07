import '@servicenow/sdk/global'

// Import tables
import './tables/vaccinations.now.ts'
import './tables/registrations.now.ts'

// Import roles
import './roles/vaccination-roles.now.ts'

// Import business rules
import './business-rules/prevent-duplicate-registration.now.ts'

// Import UI pages
import './ui-pages/vaccination-admin-dashboard.now.ts'
import './ui-pages/vaccination-user-portal.now.ts'

// Import sample data
import './records/sample-vaccinations.now.ts'

// Note: Service Portal components are created separately due to schema limitations
// The vaccination portal can be accessed via the UI Pages above