/**
 * Service for interacting with vaccination data via ServiceNow Table API
 */
export class VaccinationService {
  constructor() {
    this.vaccinationTable = "x_872084_vaccinati_vaccinations";
    this.registrationTable = "x_872084_vaccinati_registrations";
  }

  /**
   * Get all available vaccinations
   */
  async getVaccinations() {
    try {
      const response = await fetch(`/api/now/table/${this.vaccinationTable}?sysparm_display_value=all`, {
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
      console.error('Error fetching vaccinations:', error);
      throw error;
    }
  }

  /**
   * Get registration count for a specific vaccination
   */
  async getRegistrationCount(vaccinationId) {
    try {
      const response = await fetch(
        `/api/now/stats/${this.registrationTable}?sysparm_query=vaccination=${vaccinationId}^status!=canceled&sysparm_count=true`,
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
        throw new Error(errorData.error?.message || 'Failed to fetch registration count');
      }

      const { result } = await response.json();
      return result?.stats?.count || 0;
    } catch (error) {
      console.error('Error fetching registration count:', error);
      return 0; // Return 0 on error to avoid breaking the UI
    }
  }
}