import React from 'react'
import { ThinkingAnimation } from './ThinkingAnimation'

type Props = {
  baseColor: string
}
export const ThinkingBubble: React.FC<Props> = ({ baseColor }) => (
  <div className="flex justify-start items-end gap-3">
    <ThinkingAnimation baseColor={baseColor} />
  </div>
)
