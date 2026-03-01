import { useEffect, useState } from 'react'
import { detectMobile, detectWebXR } from '@/utils/device'

interface DeviceInfo {
  isMobile: boolean
  supportsWebXR: boolean
}

export function useDevice(): DeviceInfo {
  const [info, setInfo] = useState<DeviceInfo>({
    isMobile: detectMobile(),
    supportsWebXR: false,
  })

  useEffect(() => {
    detectWebXR().then((supportsWebXR) =>
      setInfo((prev) => ({ ...prev, supportsWebXR })),
    )
  }, [])

  return info
}
