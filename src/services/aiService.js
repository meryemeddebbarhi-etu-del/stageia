import api from './api'

// Couche IA (LLM + RAG sur les commits Git et rapports, sources citées).
export const aiService = {
  ask: (message, context) => api.post('/ai/assistant', { message, context }),
  summarizeProgress: (stagiaireId) => api.get(`/ai/${stagiaireId}/resume`),
  riskAnalysis: () => api.get('/ai/risques'),
}
