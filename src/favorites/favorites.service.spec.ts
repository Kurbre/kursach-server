import { Test } from '@nestjs/testing'
import { DatabaseService } from '../database/database.service'
import { FavoritesService } from './favorites.service'

describe('FavoritesService', () => {
	let service: FavoritesService

	const mockDatabaseService = {
		query: jest.fn()
	}

	beforeEach(async () => {
		jest.clearAllMocks()

		const module = await Test.createTestingModule({
			providers: [
				FavoritesService,
				{
					provide: DatabaseService,
					useValue: mockDatabaseService
				}
			]
		}).compile()

		service = module.get(FavoritesService)
	})

	it('returns the product ID for products without specifications', async () => {
		const productId = 'd0000000-0000-0000-0000-000000000001'
		mockDatabaseService.query.mockResolvedValue({
			rows: [{
				product_id: productId,
				variants: [],
				specifications: null
			}]
		})

		const favorites = await service.getFavorites('user-id')
		const query = mockDatabaseService.query.mock.calls[0][0] as string

		expect(favorites[0].id).toBe(productId)
		expect(query).toContain('p.id AS product_id')
		expect(query).toContain("to_jsonb(ps) - 'id' - 'product_id' AS specifications")
		expect(query).not.toContain('ps.*')
		expect(mockDatabaseService.query).toHaveBeenCalledWith(query, ['user-id'])
	})
})
