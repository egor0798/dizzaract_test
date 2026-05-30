export type ApiKeyStatus = 'active' | 'expired' | 'disabled';

export type ApiKey = {
  id: number
  name: string
  key: string
  status: ApiKeyStatus
  expires: string
  created: string
  lastUsed: string
}

export type CreateApiKeyPayload = Omit<ApiKey, 'id'>
export type UpdateApiKeyPayload = Partial<Omit<ApiKey, 'id'>> & { id: number }
