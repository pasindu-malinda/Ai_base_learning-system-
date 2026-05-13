const axios = require('axios');

class MLService {
  constructor() {
    this.baseURL = 'http://127.0.0.1:8000';
    this.client = axios.create({ 
      baseURL: this.baseURL, 
      timeout: 15000,
      family: 4
    });
    this.isAvailable = false;
    this.checkHealth();
  }

  async checkHealth() {
    try {
      console.log('🔄 Checking ML Service health...');
      const response = await this.client.get('/health');
      this.isAvailable = response.data.status === 'healthy' || response.data.status === 'degraded';
      console.log(`✅ ML Service: Connected (${response.data.status})`);
      console.log(`   📚 Courses indexed: ${response.data.courses_indexed || 0}`);
      return this.isAvailable;
    } catch (error) {
      this.isAvailable = false;
      console.log(`❌ ML Service: Not available - ${error.code || error.message}`);
      console.log(`   Make sure Python service is running: python ml-service-simple/app.py`);
      return false;
    }
  }

  async getRecommendations(query, studentId = null, limit = 10) {
    if (!this.isAvailable) {
      console.log('⚠️ ML Service not available, attempting to reconnect...');
      await this.checkHealth();
      if (!this.isAvailable) {
        console.log('❌ ML Service still unavailable, returning null');
        return null;
      }
    }

    try {
      console.log(`🎯 Getting recommendations for: "${query}"`);
      const response = await this.client.post('/recommend', {
        query: query,
        student_id: studentId,
        limit: limit,
        exclude_enrolled: true
      });
      
      console.log(`📡 Python service response status: ${response.status}`);
      
      if (response.data && response.data.success) {
        const recommendations = response.data.recommendations || [];
        console.log(`✅ Got ${recommendations.length} recommendations from Python service`);
        
        // Log the first recommendation structure for debugging
        if (recommendations.length > 0) {
          console.log(`   First recommendation structure:`, JSON.stringify(recommendations[0], null, 2));
        }
        
        // Transform the response - PRESERVE THE ORIGINAL SCORE (including 0%)
        const transformed = recommendations.map(rec => {
          // Handle different response formats
          if (rec.course_id) {
            return {
              course_id: rec.course_id,
              score: rec.score,  // Keep original score (could be 0)
              reason: rec.reason || "AI recommended",
              match_type: rec.match_type || "semantic",
              learning_outcomes: rec.learning_outcomes || [],
              key_skills: rec.key_skills || [],
              title: rec.title
            };
          } else if (rec.course && rec.course._id) {
            return {
              course_id: rec.course._id,
              score: rec.score,  // Keep original score (could be 0)
              reason: rec.reason || "AI recommended",
              match_type: rec.match_type || "semantic",
              learning_outcomes: rec.course.learning_outcomes || [],
              key_skills: rec.course.key_skills || [],
              title: rec.course.title
            };
          }
          return rec;
        });
        
        // Log the scores we're returning
        console.log(`   Scores from AI: ${transformed.map(r => r.score).join(', ')}`);
        
        return transformed;
      } else {
        console.log('⚠️ No recommendations in response');
        return [];
      }
    } catch (error) {
      console.error('❌ ML Service error:', error.message);
      if (error.code === 'ECONNREFUSED') {
        console.log('   Connection refused - Is Python service running?');
        this.isAvailable = false;
      } else if (error.response) {
        console.log(`   Response: ${error.response.status} - ${JSON.stringify(error.response.data)}`);
      }
      return null;
    }
  }

  async retrainModels() {
    if (!this.isAvailable) {
      await this.checkHealth();
      if (!this.isAvailable) return null;
    }
    
    try {
      const response = await this.client.post('/retrain');
      return response.data;
    } catch (error) {
      console.error('Retrain error:', error.message);
      return null;
    }
  }

  async getStats() {
    if (!this.isAvailable) return null;
    
    try {
      const response = await this.client.get('/stats');
      return response.data;
    } catch (error) {
      console.error('Get stats error:', error.message);
      return null;
    }
  }
}

module.exports = new MLService();