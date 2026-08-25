import type { Project } from '../types/Project'

const STORAGE_KEY = 'te4-project-board'

export function saveProjects(projects: Project[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

export function loadProjects(): Project[] {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    try {
        const parsed: unknown = JSON.parse(stored)
        return Array.isArray(parsed) ? parsed as Project[] : []
    } catch {
        return []
    }    
}
