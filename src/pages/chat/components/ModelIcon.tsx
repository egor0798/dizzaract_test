import React from 'react'
import type {ChatModelId} from '@types'

// Colored model icons matching the Figma design
export const ModelIcon: React.FC<{ id: ChatModelId; size?: number }> = ({ id, size = 18 }) => {
  const configs: Record<ChatModelId, React.ReactNode> = {
    best: (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_35402_3445)">
          <path d="M6.66675 9.77333V10.8573C6.66423 11.0857 6.60307 11.3097 6.48914 11.5077C6.3752 11.7057 6.21231 11.8711 6.01608 11.988C5.59951 12.2965 5.26064 12.698 5.0264 13.1604C4.79217 13.6229 4.66902 14.1336 4.66675 14.652" stroke="#A855F7" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M9.33325 9.77333V10.8573C9.33577 11.0857 9.39693 11.3097 9.51086 11.5077C9.6248 11.7057 9.78769 11.8711 9.98392 11.988C10.4005 12.2965 10.7394 12.698 10.9736 13.1604C11.2078 13.6229 11.331 14.1336 11.3333 14.652" stroke="#A855F7" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M12 6.00001H13C13.442 6.00001 13.866 5.82441 14.1785 5.51185C14.4911 5.19929 14.6667 4.77537 14.6667 4.33334C14.6667 3.89131 14.4911 3.46739 14.1785 3.15483C13.866 2.84227 13.442 2.66667 13 2.66667H12" stroke="#A855F7" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M2.66675 14.6667H13.3334" stroke="#A855F7" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M4 6C4 7.06086 4.42143 8.07828 5.17157 8.82842C5.92172 9.57857 6.93913 10 8 10C9.06087 10 10.0783 9.57857 10.8284 8.82842C11.5786 8.07828 12 7.06086 12 6V1.99999C12 1.82318 11.9298 1.65361 11.8047 1.52859C11.6797 1.40357 11.5101 1.33333 11.3333 1.33333H4.66667C4.48986 1.33333 4.32029 1.40357 4.19526 1.52859C4.07024 1.65361 4 1.82318 4 1.99999V6Z" stroke="#A855F7" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M3.99992 6.00001H2.99992C2.55789 6.00001 2.13397 5.82441 1.82141 5.51185C1.50885 5.19929 1.33325 4.77537 1.33325 4.33334C1.33325 3.89131 1.50885 3.46739 1.82141 3.15483C2.13397 2.84227 2.55789 2.66667 2.99992 2.66667H3.99992" stroke="#A855F7" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <defs>
          <clipPath id="clip0_35402_3445">
            <rect width={size} height={size} fill="white"/>
          </clipPath>
        </defs>
      </svg>
    ),
    fastest: (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.66674 9.33334C2.54059 9.33377 2.4169 9.2984 2.31005 9.23133C2.20319 9.16426 2.11757 9.06824 2.06311 8.95445C2.00865 8.84065 1.9876 8.71373 2.00241 8.58845C2.01721 8.46316 2.06726 8.34465 2.14674 8.24667L8.74674 1.44667C8.79625 1.38953 8.86372 1.35091 8.93806 1.33716C9.01241 1.32341 9.08923 1.33535 9.1559 1.37101C9.22257 1.40667 9.27513 1.46394 9.30497 1.53341C9.3348 1.60289 9.34013 1.68044 9.32008 1.75334L8.04008 5.76667C8.00233 5.86769 7.98966 5.97635 8.00314 6.08334C8.01662 6.19034 8.05585 6.29246 8.11747 6.38096C8.17909 6.46946 8.26126 6.54168 8.35693 6.59145C8.45259 6.64121 8.55891 6.66702 8.66674 6.66667H13.3334C13.4596 6.66624 13.5833 6.70162 13.6901 6.76869C13.797 6.83576 13.8826 6.93177 13.937 7.04557C13.9915 7.15937 14.0125 7.28628 13.9977 7.41157C13.9829 7.53685 13.9329 7.65537 13.8534 7.75334L7.25341 14.5533C7.2039 14.6105 7.13644 14.6491 7.06209 14.6629C6.98774 14.6766 6.91093 14.6647 6.84426 14.629C6.77759 14.5933 6.72502 14.5361 6.69519 14.4666C6.66535 14.3971 6.66002 14.3196 6.68008 14.2467L7.96008 10.2333C7.99782 10.1323 8.0105 10.0237 7.99702 9.91667C7.98354 9.80968 7.9443 9.70755 7.88268 9.61906C7.82106 9.53056 7.73889 9.45833 7.64323 9.40857C7.54756 9.3588 7.44125 9.33299 7.33341 9.33334H2.66674Z" stroke="#EAB308" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>

    ),
    creative: (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_35402_3470)">
          <path d="M8.44659 12.6667C8.62198 12.6666 8.79565 12.632 8.95764 12.5647C9.11963 12.4975 9.26675 12.3989 9.39059 12.2747L13.4933 8.16001C14.2438 7.40945 14.6655 6.39147 14.6655 5.33001C14.6655 4.26856 14.2438 3.25058 13.4933 2.50001C12.7427 1.74945 11.7247 1.32779 10.6633 1.32779C9.6018 1.32779 8.58381 1.74945 7.83325 2.50001L3.72392 6.60935C3.47385 6.85934 3.33333 7.19842 3.33325 7.55201V12C3.33325 12.1768 3.40349 12.3464 3.52851 12.4714C3.65354 12.5964 3.82311 12.6667 3.99992 12.6667H8.44659Z" stroke="#EC4899" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M10.6666 5.33334L1.33325 14.6667" stroke="#EC4899" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M11.6667 10H6" stroke="#EC4899" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <defs>
          <clipPath id="clip0_35402_3470">
            <rect width={size} height={size} fill="white"/>
          </clipPath>
        </defs>
      </svg>

    ),
    code: (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10.6667 12L14.6667 8L10.6667 4" stroke="#06B6D4" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M5.33325 4L1.33325 8L5.33325 12" stroke="#06B6D4" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    ),
    manual: (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.33325 11.3333H3.33325" stroke="#9CA3AF" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12.6667 4.66666H6.66675" stroke="#9CA3AF" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M11.3333 13.3333C12.4378 13.3333 13.3333 12.4379 13.3333 11.3333C13.3333 10.2288 12.4378 9.33334 11.3333 9.33334C10.2287 9.33334 9.33325 10.2288 9.33325 11.3333C9.33325 12.4379 10.2287 13.3333 11.3333 13.3333Z" stroke="#9CA3AF" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M4.66675 6.66666C5.77132 6.66666 6.66675 5.77123 6.66675 4.66666C6.66675 3.56209 5.77132 2.66666 4.66675 2.66666C3.56218 2.66666 2.66675 3.56209 2.66675 4.66666C2.66675 5.77123 3.56218 6.66666 4.66675 6.66666Z" stroke="#9CA3AF" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>


    ),
  }

  return configs[id];
}