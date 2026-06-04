import { describe, expect, it } from 'vitest'
import { validateDetectionForm } from './validation'

describe('validateDetectionForm', () => {
  it('requires a brand, category, market, type, and one source input', () => {
    const result = validateDetectionForm({ detectionType: '', brand: '', category: '', market: '', productLink: '', title: '', hasFile: false })
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('请选择检测类型')
    expect(result.errors).toContain('请输入品牌名')
    expect(result.errors).toContain('请选择商品类目')
    expect(result.errors).toContain('请选择目标市场')
    expect(result.errors).toContain('请上传商品图片或输入商品链接')
  })

  it('accepts a complete form with a product link', () => {
    const result = validateDetectionForm({ detectionType: 'trademark', brand: 'ACTIVEWEAR', category: 'shoes', market: 'US', productLink: 'https://www.amazon.com/dp/B0F4CGDH2P', title: '', hasFile: false })
    expect(result).toEqual({ isValid: true, errors: [] })
  })

  it('rejects unsupported image uploads', () => {
    const result = validateDetectionForm({ detectionType: 'design', brand: 'ACTIVEWEAR', category: 'shoes', market: 'US', productLink: '', title: '', hasFile: true, file: { name: 'product.gif', type: 'image/gif', size: 1200 } })
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('商品图片仅支持 JPG 或 PNG')
  })
})
