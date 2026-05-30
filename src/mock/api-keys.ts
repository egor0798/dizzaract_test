import type { ApiKey } from '@types'

export const mockApiKeys: ApiKey[] = [
  {
    id: 1,
    name: 'ai_inference_key',
    key: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
    status: 'active',
    expires: 'In 29 days',
    created: '03.04.2026',
    lastUsed: 'Never',
  },
  {
    id: 2,
    name: 'model_training_key',
    key: 'q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2',
    status: 'active',
    expires: 'In 27 days',
    created: '31.03.2026',
    lastUsed: '7 hours ago',
  },
  {
    id: 3,
    name: 'vision_model_key',
    key: 'g3h4i5j6k7l8m9n0o1p2q3r4s5t6u7v8',
    status: 'expired',
    expires: '—',
    created: '25.03.2026',
    lastUsed: '2 days ago',
  },
  {
    id: 4,
    name: 'vision_model_key_v1',
    key: 'w9x0y1z2a3b4c5d6e7f8g9h0i1j2k3l4',
    status: 'expired',
    expires: '—',
    created: '05.03.2026',
    lastUsed: '13 days ago',
  },
]
