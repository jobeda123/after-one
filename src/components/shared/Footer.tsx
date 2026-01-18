import { APP_CONFIG } from '@/config/app.config'
import React from 'react'

export default function Footer() {
  return (
    <div className="absolute bottom-8 text-center">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} {APP_CONFIG.branding.name}. All rights reserved.
        </p>
    </div>
  )
}
