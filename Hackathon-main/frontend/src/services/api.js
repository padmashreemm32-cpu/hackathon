import axios from 'axios';

const BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add request interceptor to add token to headers
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authService = {
    register: async (name, email, password) => {
        try {
            const response = await api.post('/auth/register', { name, email, password });
            console.log('Registration successful:', response.data);
            return response.data;
        } catch (error) {
            console.error('Registration error:', error.response?.data || error.message);
            throw error;
        }
    },

    login: async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { access_token } = response.data;
            localStorage.setItem('token', access_token);
            console.log('Login successful');
            return response.data;
        } catch (error) {
            console.error('Login error:', error.response?.data || error.message);
            throw error;
        }
    },

    getCurrentUser: async () => {
        try {
            const response = await api.get('/auth/me');
            console.log('Current user:', response.data);
            return response.data;
        } catch (error) {
            console.error('Get current user error:', error.response?.data || error.message);
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('isAdmin');
        console.log('Logged out successfully');
    }
};

export default api;

// Content API helpers
export const contentService = {
    getServices: async () => {
        try {
            const response = await api.get('/services');
            return response.data;
        } catch (err) {
            console.error('Error fetching services:', err.response?.data || err.message);
            throw err;
        }
    },

    // Service CRUD
    createService: async (payload) => {
        try {
            const response = await api.post('/services', payload);
            return response.data;
        } catch (err) {
            console.error('Error creating service:', err.response?.data || err.message);
            throw err;
        }
    },

    updateService: async (id, payload) => {
        try {
            const response = await api.put(`/services/${id}`, payload);
            return response.data;
        } catch (err) {
            console.error('Error updating service:', err.response?.data || err.message);
            throw err;
        }
    },

    deleteService: async (id) => {
        try {
            const response = await api.delete(`/services/${id}`);
            return response.data;
        } catch (err) {
            console.error('Error deleting service:', err.response?.data || err.message);
            throw err;
        }
    },

    getProjects: async () => {
        try {
            const response = await api.get('/projects');
            return response.data;
        } catch (err) {
            console.error('Error fetching projects:', err.response?.data || err.message);
            throw err;
        }
    },

    // Project CRUD
    createProject: async (payload) => {
        try {
            const response = await api.post('/projects', payload);
            return response.data;
        } catch (err) {
            console.error('Error creating project:', err.response?.data || err.message);
            throw err;
        }
    },

    updateProject: async (id, payload) => {
        try {
            const response = await api.put(`/projects/${id}`, payload);
            return response.data;
        } catch (err) {
            console.error('Error updating project:', err.response?.data || err.message);
            throw err;
        }
    },

    deleteProject: async (id) => {
        try {
            const response = await api.delete(`/projects/${id}`);
            return response.data;
        } catch (err) {
            console.error('Error deleting project:', err.response?.data || err.message);
            throw err;
        }
    },

    sendContactMessage: async (payload) => {
        try {
            const response = await api.post('/contact', payload);
            return response.data;
        } catch (err) {
            console.error('Error sending contact message:', err.response?.data || err.message);
            throw err;
        }
    }
    ,

    // Admin: fetch contact messages / inquiries
    getMessages: async () => {
        try {
            const response = await api.get('/contact');
            return response.data;
        } catch (err) {
            console.error('Error fetching contact messages:', err.response?.data || err.message);
            throw err;
        }
    }
    ,

    // Blog API
    getBlogs: async () => {
        try {
            const response = await api.get('/blogs');
            return response.data;
        } catch (err) {
            console.error('Error fetching blogs:', err.response?.data || err.message);
            throw err;
        }
    },

    createBlog: async (payload) => {
        try {
            const response = await api.post('/blogs', payload);
            return response.data;
        } catch (err) {
            console.error('Error creating blog:', err.response?.data || err.message);
            throw err;
        }
    },

    updateBlog: async (id, payload) => {
        try {
            const response = await api.put(`/blogs/${id}`, payload);
            return response.data;
        } catch (err) {
            console.error('Error updating blog:', err.response?.data || err.message);
            throw err;
        }
    },

    deleteBlog: async (id) => {
        try {
            const response = await api.delete(`/blogs/${id}`);
            return response.data;
        } catch (err) {
            console.error('Error deleting blog:', err.response?.data || err.message);
            throw err;
        }
    }
};
// Job API helpers
export const jobService = {
    // Admin endpoints
    getAdminJobs: async () => {
        try {
            const response = await api.get('/admin/jobs');
            return response.data;
        } catch (err) {
            console.error('Error fetching admin jobs:', err.response?.data || err.message);
            throw err;
        }
    },

    createJob: async (jobData) => {
        try {
            const response = await api.post('/admin/jobs', jobData);
            return response.data;
        } catch (err) {
            console.error('Error creating job:', err.response?.data || err.message);
            throw err;
        }
    },

    updateJob: async (jobId, jobData) => {
        try {
            const response = await api.put(`/admin/jobs/${jobId}`, jobData);
            return response.data;
        } catch (err) {
            console.error('Error updating job:', err.response?.data || err.message);
            throw err;
        }
    },

    deleteJob: async (jobId) => {
        try {
            const response = await api.delete(`/admin/jobs/${jobId}`);
            return response.data;
        } catch (err) {
            console.error('Error deleting job:', err.response?.data || err.message);
            throw err;
        }
    },

    getAllApplications: async () => {
        try {
            const response = await api.get('/admin/applications');
            return response.data;
        } catch (err) {
            console.error('Error fetching applications:', err.response?.data || err.message);
            throw err;
        }
    },

    downloadResume: async (applicationId) => {
        try {
            const response = await api.get(`/admin/applications/${applicationId}/resume`);
            return response.data;
        } catch (err) {
            console.error('Error downloading resume:', err.response?.data || err.message);
            throw err;
        }
    },

    updateApplicationStatus: async (applicationId, status) => {
        try {
            const response = await api.patch(`/admin/applications/${applicationId}/status?status=${status}`);
            return response.data;
        } catch (err) {
            console.error('Error updating application status:', err.response?.data || err.message);
            throw err;
        }
    },

    // User endpoints
    getJobs: async () => {
        try {
            const response = await api.get('/jobs');
            return response.data;
        } catch (err) {
            console.error('Error fetching jobs:', err.response?.data || err.message);
            throw err;
        }
    },

    getJobDetails: async (jobId) => {
        try {
            const response = await api.get(`/jobs/${jobId}`);
            return response.data;
        } catch (err) {
            console.error('Error fetching job details:', err.response?.data || err.message);
            throw err;
        }
    },

    applyForJob: async (jobId, applicationData) => {
        try {
            const response = await api.post(`/jobs/${jobId}/apply`, applicationData);
            return response.data;
        } catch (err) {
            console.error('Error applying for job:', err.response?.data || err.message);
            throw err;
        }
    },

    getMyApplications: async () => {
        try {
            const response = await api.get('/my-applications');
            return response.data;
        } catch (err) {
            console.error('Error fetching my applications:', err.response?.data || err.message);
            throw err;
        }
    }
};