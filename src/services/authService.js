// Servicio mock de autenticación
// En producción, esto se conectaría a un backend real

const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

// Credenciales mock (en producción esto estaría en el backend)
const MOCK_CREDENTIALS = {
  email: 'admin@portal.com',
  password: 'admin123',
}

export const authService = {
  // Login simulado
  async login(email, password) {
    await delay(800)
    
    if (email === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password) {
      const token = 'mock-jwt-token-' + Date.now()
      const user = {
        id: 1,
        email: email,
        name: 'Administrador',
        role: 'admin',
      }
      
      // Guardar en localStorage
      localStorage.setItem('auth_token', token)
      localStorage.setItem('user', JSON.stringify(user))
      
      return {
        success: true,
        token,
        user,
      }
    } else {
      throw new Error('Credenciales inválidas')
    }
  },

  // Logout
  logout() {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
  },

  // Verificar si está autenticado
  isAuthenticated() {
    const token = localStorage.getItem('auth_token')
    return !!token
  },

  // Obtener usuario actual
  getCurrentUser() {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      return JSON.parse(userStr)
    }
    return null
  },

  // Obtener token
  getToken() {
    return localStorage.getItem('auth_token')
  },
}
