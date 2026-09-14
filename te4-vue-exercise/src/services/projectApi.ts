import type { NewProject, Project, ProjectStatus } from '../types/Project'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api/projects'

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    credentials: 'include',
    headers: {
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const data = await response.json().catch(() => null)
    throw new Error(data?.message ?? 'Det gick inte att ansluta till API:et.')
  }

  if (response.status === 204) {
    return undefined as T
  }

  return response.json() as Promise<T>
}

export function getProjects(): Promise<Project[]> {
  return request<Project[]>(API_URL)
}

export function createProject(project: NewProject): Promise<Project> {
  return request<Project>(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(project),
  })
}

export function updateProjectStatus(id: string, status: ProjectStatus): Promise<Project> {
  return request<Project>(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  })
}

export function deleteProject(id: string): Promise<void> {
  return request<void>(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
}
