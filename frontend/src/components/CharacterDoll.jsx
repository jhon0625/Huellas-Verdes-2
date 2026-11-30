import React from 'react'
import { CLOTHING_CATALOG } from '../constants/avatars'

export default function CharacterDoll({ equipped = {}, size = 200 }) {
  // Función auxiliar para obtener el objeto completo de la prenda equipada
  const getItemLayer = (categoryId) => {
    const itemId = equipped?.[categoryId]
    if (!itemId) return null
    return CLOTHING_CATALOG.find(item => item.id === itemId)
  }

  const isFemale = equipped?.gender === 'female'
  const gorra = getItemLayer('gorras')
  const gafas = getItemLayer('gafas')
  const ropa = getItemLayer('ropa')
  const accesorio = getItemLayer('accesorios')

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ userSelect: 'none', display: 'block', margin: '0 auto' }}
    >
      {/* ==================== CAPA 1: MUÑECO BASE ==================== */}
      {isFemale && (
        /* Cabello largo posterior para personaje femenino */
        <path
          d="M 55 56 C 50 32, 72 20, 100 20 C 128 20, 150 32, 145 56 L 150 128 C 150 138, 138 140, 134 134 L 134 95 L 66 95 L 66 134 C 62 140, 50 138, 50 128 Z"
          fill="#4A2E2B"
        />
      )}

      {/* Piernas y zapatos */}
      <rect x="78" y="160" width="18" height="50" rx="9" fill="#D7CCC8" />
      <rect x="104" y="160" width="18" height="50" rx="9" fill="#D7CCC8" />
      <ellipse cx="87" cy="210" rx="13" ry="7" fill="#4E342E" />
      <ellipse cx="113" cy="210" rx="13" ry="7" fill="#4E342E" />

      {/* Brazos */}
      <rect x="42" y="105" width={isFemale ? 14 : 16} height="52" rx="7" fill="#F5CBA7" transform="rotate(10 42 105)" />
      <rect x={isFemale ? 144 : 142} y="105" width={isFemale ? 14 : 16} height="52" rx="7" fill="#F5CBA7" transform="rotate(-10 158 105)" />

      {/* Torso base */}
      {isFemale ? (
        <path
          d="M 65 112 C 65 103, 73 100, 82 100 L 118 100 C 127 100, 135 103, 135 112 L 132 134 L 138 156 C 139 162, 133 165, 126 165 L 74 165 C 67 165, 61 162, 62 156 L 68 134 Z"
          fill="#E0E0E0"
        />
      ) : (
        <rect x="62" y="100" width="76" height="65" rx="16" fill="#E0E0E0" />
      )}

      {/* Orejas y cabeza */}
      <circle cx="64" cy="65" r="8" fill="#F5CBA7" />
      <circle cx="136" cy="65" r="8" fill="#F5CBA7" />
      <rect x="65" y="30" width="70" height="70" rx="30" fill="#F5CBA7" />

      {/* Cabello frontal */}
      {isFemale ? (
        <>
          <path
            d="M 63 54 C 63 29, 137 29, 137 54 C 132 42, 118 37, 102 44 C 88 37, 70 41, 63 54 Z"
            fill="#4A2E2B"
          />
          <path
            d="M 63 52 C 59 64, 60 80, 65 92"
            stroke="#4A2E2B"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 137 52 C 141 64, 140 80, 135 92"
            stroke="#4A2E2B"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ) : (
        <path d="M 65 50 C 65 30, 135 30, 135 50 C 135 38, 120 25, 100 25 C 80 25, 65 38, 65 50 Z" fill="#4A2E2B" />
      )}

      {/* Ojos y pestañas */}
      {isFemale && (
        <>
          <path d="M 80 59 L 76 56 M 84 57 L 82 54" stroke="#2C3E50" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 120 59 L 124 56 M 116 57 L 118 54" stroke="#2C3E50" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      <circle cx="85" cy="62" r="4.5" fill="#2C3E50" />
      <circle cx="115" cy="62" r="4.5" fill="#2C3E50" />
      <circle cx="83.5" cy="60.5" r="1.5" fill="#FFFFFF" />
      <circle cx="113.5" cy="60.5" r="1.5" fill="#FFFFFF" />

      {/* Mejillas y sonrisa */}
      <ellipse cx="77" cy="69" rx="5" ry="3" fill="#FF8A80" opacity={isFemale ? 0.75 : 0.6} />
      <ellipse cx="123" cy="69" rx="5" ry="3" fill="#FF8A80" opacity={isFemale ? 0.75 : 0.6} />
      <path d="M 92 72 Q 100 80 108 72" stroke={isFemale ? '#C0392B' : '#2C3E50'} strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* ==================== CAPA 2: ROPA / TORSO ==================== */}
      {ropa?.svgContent}

      {/* ==================== CAPA 3: GAFAS ==================== */}
      {gafas?.svgContent}

      {/* ==================== CAPA 4: GORRAS Y SOMBREROS ==================== */}
      {gorra?.svgContent}

      {/* ==================== CAPA 5: ACCESORIOS ==================== */}
      {accesorio?.svgContent}
    </svg>
  )
}