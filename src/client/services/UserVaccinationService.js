/**
 * Service for user vaccination registration and history
 */
export class UserVaccinationService {
  constructor() {
    this.vaccinationTable = "x_872084_vaccinati_vaccinations";
    this.registrationTable = "x_872084_vaccinati_registrations";
    this._currentUser = null;
  }

  /**
   * Get current user information using sys_user_session API
   */
  async getCurrentUser() {
    if (this._currentUser) {
      return this._currentUser;
    }

    try {
      // First try to get the current user session information
      const sessionResponse = await fetch('/api/now/table/sys_user_session?sysparm_query=session_id=javascript:gs.getSessionID()&sysparm_fields=user&sysparm_limit=1', {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (sessionResponse.ok) {
        const sessionData = await sessionResponse.json();
        if (sessionData.result && sessionData.result.length > 0) {
          const userId = sessionData.result[0].user;
          
          // Get the full user record
          const userResponse = await fetch(`/api/now/table/sys_user/${userId}?sysparm_fields=sys_id,name,user_name`, {
            method: "GET",
            headers: {
              "Accept": "application/json",
              "X-UserToken": window.g_ck
            },
          });

          if (userResponse.ok) {
            const userData = await userResponse.json();
            if (userData.result) {
              this._currentUser = userData.result;
              return this._currentUser;
            }
          }
        }
      }

      // Fallback: try to get user by querying with a server script
      const fallbackResponse = await fetch('/api/now/table/sys_user?sysparm_limit=1&sysparm_fields=sys_id,name,user_name&sysparm_query=active=true^user_name=javascript:gs.getUserName()', {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (fallbackResponse.ok) {
        const fallbackData = await fallbackResponse.json();
        if (fallbackData.result && fallbackData.result.length > 0) {
          this._currentUser = fallbackData.result[0];
          return this._currentUser;
        }
      }

      throw new Error('Unable to determine current user');
    } catch (error) {
      console.error('Error getting current user:', error);
      throw new Error('Failed to get current user information. Please ensure you are logged in.');
    }
  }

  /**
   * Get all available vaccinations that users can register for
   */
  async getAvailableVaccinations() {
    try {
      const response = await fetch(`/api/now/table/${this.vaccinationTable}?sysparm_display_value=all&sysparm_query=ORDERBYvaccine_name`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to fetch vaccinations');
      }

      const { result } = await response.json();
      return result || [];
    } catch (error) {
      console.error('Error fetching available vaccinations:', error);
      throw error;
    }
  }

  /**
   * Register current user for a vaccination
   */
  async registerForVaccination(vaccinationId) {
    try {
      const currentUser = await this.getCurrentUser();
      const currentUserId = typeof currentUser.sys_id === 'object' ? 
        currentUser.sys_id.value : currentUser.sys_id;

      const now = new Date();
      const registrationDateTime = now.getFullYear() + '-' + 
        String(now.getMonth() + 1).padStart(2, '0') + '-' + 
        String(now.getDate()).padStart(2, '0') + ' ' + 
        String(now.getHours()).padStart(2, '0') + ':' + 
        String(now.getMinutes()).padStart(2, '0') + ':' + 
        String(now.getSeconds()).padStart(2, '0');

      const registrationData = {
        user_full_name: currentUserId,
        vaccination: vaccinationId,
        registration_date: registrationDateTime,
        status: 'pending'
      };

      const response = await fetch(`/api/now/table/${this.registrationTable}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify(registrationData),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error?.message || 'Failed to register for vaccination');
      }

      return result;
    } catch (error) {
      console.error('Error registering for vaccination:', error);
      throw error;
    }
  }

  /**
   * Get current user's vaccination registrations with detailed vaccination information
   */
  async getUserRegistrations() {
    try {
      const currentUser = await this.getCurrentUser();
      const currentUserId = typeof currentUser.sys_id === 'object' ? 
        currentUser.sys_id.value : currentUser.sys_id;

      // Updated to properly request related fields with display values
      const queryParams = new URLSearchParams({
        sysparm_query: `user_full_name=${currentUserId}`,
        sysparm_display_value: 'all',
        sysparm_fields: 'sys_id,vaccination,registration_date,status,vaccination.vaccine_name,vaccination.city,vaccination.vaccination_start_date,vaccination.vaccination_end_date',
        sysparm_order_by: 'registration_date'
      });

      const response = await fetch(
        `/api/now/table/${this.registrationTable}?${queryParams.toString()}`,
        {
          method: "GET",
          headers: {
            "Accept": "application/json",
            "X-UserToken": window.g_ck
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to fetch user registrations');
      }

      const { result } = await response.json();
      
      // Log the structure for debugging
      if (result && result.length > 0) {
        console.log('Sample registration record structure:', result[0]);
      }
      
      return result || [];
    } catch (error) {
      console.error('Error fetching user registrations:', error);
      throw error;
    }
  }

  /**
   * Cancel a user's registration
   */
  async cancelRegistration(registrationId) {
    try {
      const response = await fetch(`/api/now/table/${this.registrationTable}/${registrationId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify({ status: 'canceled' }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error?.message || 'Failed to cancel registration');
      }

      return result;
    } catch (error) {
      console.error('Error canceling registration:', error);
      throw error;
    }
  }
}