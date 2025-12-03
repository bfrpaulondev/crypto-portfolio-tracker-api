export type TransactionProps = {
  assetSymbol: string
  quantity: number
  pricePerCoin: number
  type: 'BUY' | 'SELL'
  date: Date
  portfolioId: string
}

export class Transaction {
  public readonly id?: string
  public readonly assetSymbol: string
  public readonly quantity: number
  public readonly pricePerCoin: number
  public readonly type: 'BUY' | 'SELL'
  public readonly date: Date
  public readonly portfolioId: string

  constructor(props: TransactionProps, id?: string) {
    Object.assign(this, props)
    this.id = id
    this.date = props.date || new Date()
  }

  get totalValue(): number {
    return this.quantity * this.pricePerCoin
  }
}
