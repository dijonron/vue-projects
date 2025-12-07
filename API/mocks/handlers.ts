import { http, HttpResponse } from 'msw'

const projects = [
  {
    id: 'p-1',
    name: 'Marketing Website Redesign',
    status: 'active',
    owner: 'Alice',
    createdAt: '2024-01-14T09:30:00Z',
  },
  {
    id: 'p-2',
    name: 'Internal Admin Dashboard',
    status: 'paused',
    owner: 'Bob',
    createdAt: '2024-02-02T15:20:00Z',
  },
  {
    id: 'p-3',
    name: 'Mobile App Prototype',
    status: 'active',
    owner: 'Grace',
    createdAt: '2024-03-09T18:45:00Z',
  },
]

export const handlers = [
  http.get('https://api.example.com/projects', () => {
    return HttpResponse.json(projects, { status: 200 })
  }),

  http.get('https://api.example.com/projects/:id', ({ params }) => {
    const project = projects.find((p) => p.id === params.id)

    if (!project) {
      return HttpResponse.json({ message: 'Project not found' }, { status: 404 })
    }

    return HttpResponse.json(
      {
        ...project,
        description: 'This is a mock project used for the projects api.',
        tags: ['example', 'mock', 'test'],
      },
      { status: 200 },
    )
  }),
]
