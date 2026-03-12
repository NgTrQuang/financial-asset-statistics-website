import React from 'react'
import { ASSETS } from '../services/api.js'

const GROUP_ORDER = ['crypto', 'commodity', 'stock', 'forex']
const GROUP_LABELS = {
  crypto: 'Crypto',
  commodity: 'Commodity',
  stock: 'Stock',
  forex: 'Forex',
}

/**
 * AssetSelector component – grouped toggle-chip list for selecting one or more assets.
 * @param {{ selectedAssets: Array, onSelectionChange: Function }} props
 */
function AssetSelector({ selectedAssets, onSelectionChange }) {
  const toggle = (asset) => {
    const isSelected = selectedAssets.some((a) => a.id === asset.id)
    if (isSelected) {
      onSelectionChange(selectedAssets.filter((a) => a.id !== asset.id))
    } else {
      onSelectionChange([...selectedAssets, asset])
    }
  }

  const groups = GROUP_ORDER.reduce((acc, type) => {
    const items = ASSETS.filter((a) => a.type === type)
    if (items.length > 0) acc.push({ type, label: GROUP_LABELS[type], items })
    return acc
  }, [])

  const totalSelected = selectedAssets.length

  return (
    <div className="asset-selector">
      <div className="asset-selector-header">
        <span className="asset-selector-title">Assets</span>
        {totalSelected > 0 && (
          <span className="asset-selector-count">{totalSelected} selected</span>
        )}
      </div>
      <div className="asset-groups">
        {groups.map(({ type, label, items }) => (
          <div key={type} className="asset-group">
            <span className={`asset-group-label ${type}`}>{label}</span>
            <div className="asset-tags">
              {items.map((asset) => {
                const isSelected = selectedAssets.some((a) => a.id === asset.id)
                return (
                  <button
                    key={asset.id}
                    className={`asset-tag${isSelected ? ' selected' : ''}`}
                    onClick={() => toggle(asset)}
                    type="button"
                    title={asset.label}
                  >
                    {asset.label}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AssetSelector
