import api from './api'

export const uploadService = {
  async uploadImage(file: File): Promise<{ url: string; filename: string }> {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post<{ url: string; filename: string; message: string }>(
      '/upload/image',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return response.data
  },

  async uploadAudio(file: File): Promise<{ url: string; filename: string }> {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post<{ url: string; filename: string; message: string }>(
      '/upload/audio',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return response.data
  },

  async deleteFile(type: 'image' | 'audio', filename: string): Promise<void> {
    await api.delete(`/upload/delete?type=${type}&filename=${filename}`)
  },
}
