import api from './api'

export const gitService = {
  getRepoForStage: (stageId) => api.get(`/git/stages/${stageId}`),
  listCommits: (repositoryId, params) => api.get(`/git/repositories/${repositoryId}/commits`, { params }),
}
