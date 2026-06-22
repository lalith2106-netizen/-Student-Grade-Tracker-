/**
 * API utility functions for communicating with the Spring Boot backend
 */

// Helper to handle response and extract validation errors
async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = 'An error occurred';
    try {
      const errorData = await response.json();
      if (errorData.validationErrors) {
        // Return a combined validation error string or structured data
        return {
          error: true,
          status: response.status,
          validationErrors: errorData.validationErrors,
          message: errorData.message || 'Validation failed'
        };
      }
      errorMessage = errorData.message || errorMessage;
    } catch (e) {
      // JSON parsing failed
    }
    return {
      error: true,
      status: response.status,
      message: errorMessage
    };
  }

  // Handle empty response (204 No Content)
  if (response.status === 244 || response.status === 204) {
    return { success: true };
  }

  const data = await response.json();
  return { success: true, data };
}

export const api = {
  // Fetch all students (with optional query parameters)
  async getStudents(search = '', sortBy = 'id', direction = 'asc') {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (sortBy) params.append('sortBy', sortBy);
    if (direction) params.append('direction', direction);
    
    const url = `/api/students?${params.toString()}`;
    const response = await fetch(url);
    return handleResponse(response);
  },

  // Fetch statistics
  async getStatistics() {
    const response = await fetch('/api/students/statistics');
    return handleResponse(response);
  },

  // Fetch single student
  async getStudent(id) {
    const response = await fetch(`/api/students/${id}`);
    return handleResponse(response);
  },

  // Create new student
  async createStudent(student) {
    const response = await fetch('/api/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(student)
    });
    return handleResponse(response);
  },

  // Update existing student
  async updateStudent(id, student) {
    const response = await fetch(`/api/students/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(student)
    });
    return handleResponse(response);
  },

  // Delete student
  async deleteStudent(id) {
    const response = await fetch(`/api/students/${id}`, {
      method: 'DELETE'
    });
    return handleResponse(response);
  }
};
