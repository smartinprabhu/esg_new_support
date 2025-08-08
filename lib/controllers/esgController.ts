import { esgService } from '../services/esgService';
import { ESGStandard, ESGGoal, ESGReport, ESGData } from '../types';

class ESGController {
  // Get ESG standards
  async getStandards(): Promise<{ success: boolean; data?: ESGStandard[]; error?: string }> {
    try {
      const response = await esgService.getStandards();
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch ESG standards'
      };
    }
  }

  // Update standard selection
  async updateStandardSelection(standardId: string, selected: boolean): Promise<{ success: boolean; data?: ESGStandard[]; error?: string }> {
    try {
      // Validate input
      if (!standardId) {
        return {
          success: false,
          error: 'Standard ID is required'
        };
      }

      const response = await esgService.updateStandardSelection(standardId, selected);
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to update standard selection'
      };
    }
  }

  // Get ESG goals
  async getGoals(): Promise<{ success: boolean; data?: ESGGoal[]; error?: string }> {
    try {
      const response = await esgService.getGoals();
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch ESG goals'
      };
    }
  }

  // Get ESG data
  async getESGData(): Promise<{ success: boolean; data?: ESGData; error?: string }> {
    try {
      const response = await esgService.getESGData();
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch ESG data'
      };
    }
  }

  // Generate report
  async generateReport(reportData: { standard: string; period: string; format: string }): Promise<{ success: boolean; data?: ESGReport; error?: string }> {
    try {
      // Validate input
      if (!reportData.standard || !reportData.period || !reportData.format) {
        return {
          success: false,
          error: 'All report parameters are required'
        };
      }

      const response = await esgService.generateReport(reportData);
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to generate report'
      };
    }
  }

  // Get reports
  async getReports(): Promise<{ success: boolean; data?: ESGReport[]; error?: string }> {
    try {
      const response = await esgService.getReports();
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch reports'
      };
    }
  }

  // Update goal progress
  async updateGoalProgress(goalId: string, current: number): Promise<{ success: boolean; data?: ESGGoal; error?: string }> {
    try {
      // Validate input
      if (!goalId) {
        return {
          success: false,
          error: 'Goal ID is required'
        };
      }

      if (current < 0) {
        return {
          success: false,
          error: 'Progress cannot be negative'
        };
      }

      const response = await esgService.updateGoalProgress(goalId, current);
      
      return {
        success: response.success,
        data: response.data,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to update goal progress'
      };
    }
  }

  // Get goals by category
  async getGoalsByCategory(category: 'environmental' | 'social' | 'governance'): Promise<{ success: boolean; data?: ESGGoal[]; error?: string }> {
    try {
      const response = await esgService.getGoals();
      
      if (response.success && response.data) {
        const filteredGoals = response.data.filter(goal => goal.category === category);
        
        return {
          success: true,
          data: filteredGoals
        };
      } else {
        return {
          success: false,
          error: response.error || 'Failed to fetch goals'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch goals by category'
      };
    }
  }

  // Get goals by status
  async getGoalsByStatus(status: 'on-track' | 'at-risk' | 'behind'): Promise<{ success: boolean; data?: ESGGoal[]; error?: string }> {
    try {
      const response = await esgService.getGoals();
      
      if (response.success && response.data) {
        const filteredGoals = response.data.filter(goal => goal.status === status);
        
        return {
          success: true,
          data: filteredGoals
        };
      } else {
        return {
          success: false,
          error: response.error || 'Failed to fetch goals'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch goals by status'
      };
    }
  }

  // Calculate overall ESG score
  async calculateESGScore(): Promise<{ success: boolean; data?: { score: number; breakdown: { environmental: number; social: number; governance: number } }; error?: string }> {
    try {
      const [goalsResponse, dataResponse] = await Promise.all([
        esgService.getGoals(),
        esgService.getESGData()
      ]);

      if (!goalsResponse.success || !dataResponse.success) {
        return {
          success: false,
          error: 'Failed to fetch data for score calculation'
        };
      }

      const goals = goalsResponse.data || [];
      const data = dataResponse.data;

      // Calculate environmental score
      const environmentalGoals = goals.filter(goal => goal.category === 'environmental');
      const environmentalScore = environmentalGoals.length > 0 
        ? environmentalGoals.reduce((sum, goal) => sum + goal.progress, 0) / environmentalGoals.length
        : 0;

      // Calculate social score
      const socialGoals = goals.filter(goal => goal.category === 'social');
      const socialScore = socialGoals.length > 0 
        ? socialGoals.reduce((sum, goal) => sum + goal.progress, 0) / socialGoals.length
        : 0;

      // Calculate governance score
      const governanceGoals = goals.filter(goal => goal.category === 'governance');
      const governanceScore = governanceGoals.length > 0 
        ? governanceGoals.reduce((sum, goal) => sum + goal.progress, 0) / governanceGoals.length
        : 0;

      // Calculate overall score
      const overallScore = Math.round((environmentalScore + socialScore + governanceScore) / 3);

      return {
        success: true,
        data: {
          score: overallScore,
          breakdown: {
            environmental: Math.round(environmentalScore),
            social: Math.round(socialScore),
            governance: Math.round(governanceScore)
          }
        }
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to calculate ESG score'
      };
    }
  }

  // Get report statistics
  async getReportStatistics(): Promise<{ success: boolean; data?: { total: number; completed: number; draft: number; generating: number }; error?: string }> {
    try {
      const response = await esgService.getReports();
      
      if (response.success && response.data) {
        const reports = response.data;
        const total = reports.length;
        const completed = reports.filter(r => r.status === 'completed').length;
        const draft = reports.filter(r => r.status === 'draft').length;
        const generating = reports.filter(r => r.status === 'generating').length;

        return {
          success: true,
          data: {
            total,
            completed,
            draft,
            generating
          }
        };
      } else {
        return {
          success: false,
          error: response.error || 'Failed to fetch report statistics'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'Failed to calculate report statistics'
      };
    }
  }
}

export const esgController = new ESGController();
