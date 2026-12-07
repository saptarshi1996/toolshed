import { lazy, type ComponentType } from 'react'
import type { IconName } from '../components/Icon'

export interface Tool {
  id: string
  name: string
  /** URL of the tool's page. Keep these unique across all groups. */
  path: string
  /** Key into the icon set in components/Icon.tsx. */
  icon: IconName
  /** Loaded on first visit, so each tool is its own chunk. */
  component: ComponentType
}

export interface ToolGroup {
  id: string
  name: string
  /** Text shown as the group's icon. */
  glyph: string
  tools: Tool[]
}

export const groups: ToolGroup[] = [
  {
    id: 'json',
    name: 'JSON',
    glyph: '{ }',
    tools: [
      {
        id: 'compare',
        name: 'Compare',
        path: '/compare',
        icon: 'compare',
        component: lazy(() => import('./json/Compare').then((m) => ({ default: m.Compare }))),
      },
      {
        id: 'format',
        name: 'Format',
        path: '/format',
        icon: 'format',
        component: lazy(() => import('./json/Format').then((m) => ({ default: m.Format }))),
      },
      {
        id: 'stringify',
        name: 'Stringify',
        path: '/stringify',
        icon: 'stringify',
        component: lazy(() => import('./json/Stringify').then((m) => ({ default: m.Stringify }))),
      },
      {
        id: 'parse',
        name: 'Parse',
        path: '/parse',
        icon: 'parse',
        component: lazy(() => import('./json/Parse').then((m) => ({ default: m.Parse }))),
      },
      {
        id: 'to-csv',
        name: 'To CSV',
        path: '/to-csv',
        icon: 'csv',
        component: lazy(() => import('./json/ToCsv').then((m) => ({ default: m.ToCsv }))),
      },
      {
        id: 'from-csv',
        name: 'From CSV',
        path: '/from-csv',
        icon: 'braces',
        component: lazy(() => import('./json/FromCsv').then((m) => ({ default: m.FromCsv }))),
      },
    ],
  },
  {
    id: 'text',
    name: 'TEXT',
    glyph: 'Aa',
    tools: [
      {
        id: 'base64',
        name: 'Base64',
        path: '/base64',
        icon: 'base64',
        component: lazy(() => import('./text/Base64').then((m) => ({ default: m.Base64 }))),
      },
      {
        id: 'base64-decode',
        name: 'Decode Base64',
        path: '/base64-decode',
        icon: 'decode',
        component: lazy(() => import('./text/Base64Decode').then((m) => ({ default: m.Base64Decode }))),
      },
      {
        id: 'url',
        name: 'URL',
        path: '/url',
        icon: 'url',
        component: lazy(() => import('./text/Url').then((m) => ({ default: m.Url }))),
      },
    ],
  },
  {
    id: 'auth',
    name: 'AUTH',
    glyph: 'ID',
    tools: [
      {
        id: 'jwt',
        name: 'JWT',
        path: '/jwt',
        icon: 'jwt',
        component: lazy(() => import('./auth/Jwt').then((m) => ({ default: m.Jwt }))),
      },
    ],
  },
  {
    id: 'time',
    name: 'TIME',
    glyph: '12',
    tools: [
      {
        id: 'timestamp',
        name: 'Timestamp',
        path: '/timestamp',
        icon: 'clock',
        component: lazy(() => import('./time/Timestamp').then((m) => ({ default: m.Timestamp }))),
      },
    ],
  },
  {
    id: 'generate',
    name: 'GENERATE',
    glyph: '#',
    tools: [
      {
        id: 'uuid',
        name: 'UUID',
        path: '/uuid',
        icon: 'uuid',
        component: lazy(() => import('./generate/Uuid').then((m) => ({ default: m.Uuid }))),
      },
      {
        id: 'hash',
        name: 'Hash',
        path: '/hash',
        icon: 'hash',
        component: lazy(() => import('./generate/Hash').then((m) => ({ default: m.Hash }))),
      },
    ],
  },
]

export const allTools = groups.flatMap((group) => group.tools.map((tool) => ({ group, tool })))

export function findByPath(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return allTools.find(({ tool }) => tool.path === path)
}
