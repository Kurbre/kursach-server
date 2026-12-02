import { ColorResponse } from '../colors/dto/color-response.dto'
import { ProductVariantResponseDto } from '../products/dto/product-variant-response.dto'
import { OrderItemResponseDto } from './dto/order-item-response.dto'
import { OrderResponseDto } from './dto/order-response.dto'

export const parseOrderItems = (value: unknown): OrderItemResponseDto[] => {
	let items: unknown[] = []

	if (typeof value === 'string') {
		try {
			items = JSON.parse(value)
		} catch {
			items = []
		}
	} else if (Array.isArray(value)) {
		items = value
	}

	return items.map(item => {
		const orderItem = item as Record<string, any>
		const variant = orderItem.productVariant as
			| Record<string, any>
			| null
			| undefined

		return {
			...orderItem,
			price: Number(orderItem.price),
			productVariant: variant
				? ({
						...variant,
						color: variant.color as ColorResponse
					} as ProductVariantResponseDto)
				: null
		} as OrderItemResponseDto
	})
}

export const mapOrderRow = (row: Record<string, any>): OrderResponseDto =>
	({
		id: row.id,
		userId: row.user_id,
		totalPrice: Number(row.total_price),
		status: row.status,
		deliveryMethod: row.delivery_method,
		deliveryInfo: row.delivery_info,
		createdAt: row.created_at,
		updatedAt: row.updated_at,
		items: parseOrderItems(row.items)
	}) as OrderResponseDto
