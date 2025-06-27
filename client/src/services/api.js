import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
});

// Add a request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwt');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// TEMP: Mock API responses for development
if (process.env.REACT_APP_USE_MOCKS === 'true') {
  api.interceptors.response.use((response) => response, (error) => {
    const { config } = error;
    // Mock GET /dashboard-stats
    if (config && config.url && config.url.endsWith('/dashboard-stats') && config.method === 'get') {
      return Promise.resolve({
        data: {
          totalJobs: 42,
          applicationsPending: 7,
          savedJobs: 15,
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock GET /jobs/:id
    const jobDetailMatch = config && config.url && config.url.match(/\/jobs\/(\d+)$/);
    if (jobDetailMatch && config.method === 'get') {
      const jobId = jobDetailMatch[1];
      return Promise.resolve({
        data: {
          id: jobId,
          title: `Mock Job Title ${jobId}`,
          publisher: 'Mock Publisher',
          tags: ['Remote', 'Part-time'],
          budget: 200,
          description: 'This is a mock job description for development purposes.',
          category: 'Development',
          skills: ['React', 'Node.js'],
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock POST /jobs/:id/apply
    const jobApplyMatch = config && config.url && config.url.match(/\/jobs\/(\d+)\/apply$/);
    if (jobApplyMatch && config.method === 'post') {
      return Promise.resolve({
        data: { success: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock GET /users/me/wishlist
    if (config && config.url && config.url.endsWith('/users/me/wishlist') && config.method === 'get') {
      return Promise.resolve({
        data: {
          jobs: [
            {
              id: 1,
              title: 'Mock Saved Job 1',
              publisher: 'Mock Publisher',
              tags: ['Remote', 'Part-time'],
              budget: 150,
              description: 'This is a saved job in your wishlist.',
              category: 'Design',
              skills: ['UI/UX'],
            },
            {
              id: 2,
              title: 'Mock Saved Job 2',
              publisher: 'Mock Publisher',
              tags: ['Full-time'],
              budget: 300,
              description: 'Another saved job in your wishlist.',
              category: 'Development',
              skills: ['React', 'Node.js'],
            },
          ],
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock DELETE /users/me/wishlist/:jobId
    const wishlistRemoveMatch = config && config.url && config.url.match(/\/users\/me\/wishlist\/(\d+)$/);
    if (wishlistRemoveMatch && config.method === 'delete') {
      return Promise.resolve({
        data: { success: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock GET /users/me/profile
    if (config && config.url && config.url.endsWith('/users/me/profile') && config.method === 'get') {
      return Promise.resolve({
        data: {
          name: 'Dev User',
          skills: ['React', 'Node.js'],
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock PUT /users/me/profile
    if (config && config.url && config.url.endsWith('/users/me/profile') && config.method === 'put') {
      return Promise.resolve({
        data: { success: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock POST /users/me/resume
    if (config && config.url && config.url.endsWith('/users/me/resume') && config.method === 'post') {
      return Promise.resolve({
        data: { success: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock GET /publisher/jobs
    if (config && config.url && config.url.endsWith('/publisher/jobs') && config.method === 'get') {
      return Promise.resolve({
        data: {
          jobs: [
            {
              id: 1,
              title: 'Mock Publisher Job 1',
              budget: 500,
              duration: '2 weeks',
              skills: ['React', 'Node.js'],
            },
            {
              id: 2,
              title: 'Mock Publisher Job 2',
              budget: 800,
              duration: '1 month',
              skills: ['UI/UX', 'Design'],
            },
          ],
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock GET /publisher/jobs/:id
    const pubJobDetailMatch = config && config.url && config.url.match(/\/publisher\/jobs\/(\d+)$/);
    if (pubJobDetailMatch && config.method === 'get') {
      const jobId = pubJobDetailMatch[1];
      return Promise.resolve({
        data: {
          id: jobId,
          title: `Mock Publisher Job ${jobId}`,
          budget: 500 + 100 * Number(jobId),
          duration: '2 weeks',
          skills: ['React', 'Node.js'],
          description: 'This is a mock job for editing.',
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock POST /publisher/jobs
    if (config && config.url && config.url.endsWith('/publisher/jobs') && config.method === 'post') {
      return Promise.resolve({
        data: { success: true },
        status: 201,
        statusText: 'Created',
        headers: {},
        config,
      });
    }
    // Mock PUT /publisher/jobs/:id
    const pubJobEditMatch = config && config.url && config.url.match(/\/publisher\/jobs\/(\d+)$/);
    if (pubJobEditMatch && config.method === 'put') {
      return Promise.resolve({
        data: { success: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock DELETE /publisher/jobs/:id
    const pubJobDeleteMatch = config && config.url && config.url.match(/\/publisher\/jobs\/(\d+)$/);
    if (pubJobDeleteMatch && config.method === 'delete') {
      return Promise.resolve({
        data: { success: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock GET /admin/users
    if (config && config.url && config.url.endsWith('/admin/users') && config.method === 'get') {
      return Promise.resolve({
        data: {
          users: [
            { email: 'dev@example.com', role: ['user', 'publisher', 'admin'], name: 'Dev User' },
            { email: 'user2@example.com', role: 'user', name: 'User Two' },
            { email: 'publisher@example.com', role: 'publisher', name: 'Publisher User' },
          ],
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock GET /admin/jobs
    if (config && config.url && config.url.endsWith('/admin/jobs') && config.method === 'get') {
      return Promise.resolve({
        data: {
          jobs: [
            { id: 1, title: 'Job 1', publisher: 'publisher@example.com', status: 'pending' },
            { id: 2, title: 'Job 2', publisher: 'dev@example.com', status: 'approved' },
            { id: 3, title: 'Job 3', publisher: 'user2@example.com', status: 'rejected' },
          ],
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock POST /admin/approve-job
    if (config && config.url && config.url.endsWith('/admin/approve-job') && config.method === 'post') {
      return Promise.resolve({
        data: { success: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock POST /admin/verify-payment
    if (config && config.url && config.url.endsWith('/admin/verify-payment') && config.method === 'post') {
      return Promise.resolve({
        data: { success: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    // Mock POST /register/publisher
    if (config && config.url && config.url.endsWith('/register/publisher') && config.method === 'post') {
      return Promise.resolve({
        data: { success: true },
        status: 201,
        statusText: 'Created',
        headers: {},
        config,
      });
    }
    return Promise.reject(error);
  });
}
// END TEMP

export default api; 