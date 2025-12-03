import { Portfolio } from '../entities/Portfolio'

export interface IPortfolioRepository {
  findByUserId(userId: string): Promise<Portfolio | null>
  save(portfolio: Portfolio): Promise<Portfolio>
}
