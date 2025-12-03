import { Transaction } from './Transaction'

export type PortfolioProps = {
  userId: string
  name: string
  transactions: Transaction[]
  createdAt?: Date
  updatedAt?: Date
}

export class Portfolio {
  public readonly id?: string
  public readonly userId: string
  public readonly name: string
  public transactions: Transaction[]
  public readonly createdAt: Date
  public readonly updatedAt: Date

  constructor(props: PortfolioProps, id?: string) {
    this.id = id
    this.userId = props.userId
    this.name = props.name || 'Meu Portfólio'
    this.transactions = props.transactions || []
    this.createdAt = props.createdAt ?? new Date()
    this.updatedAt = props.updatedAt ?? new Date()
  }

  get totalInvested(): number {
    return this.transactions
      .filter(t => t.type === 'BUY')
      .reduce((sum, t) => sum + t.totalValue, 0)
  }

  get currentValue(): number {
    // será calculado depois com preços reais
    return 0
  }
}
