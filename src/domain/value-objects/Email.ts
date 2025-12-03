export class Email {
  private readonly _value: string

  constructor(value: string) {
    if (!this.isValid(value)) {
      throw new Error('Email inválido')
    }
    this._value = value.toLowerCase()
  }

  get value(): string {
    return this._value
  }

  private isValid(email: string): boolean {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return re.test(email)
  }

  equals(other: Email): boolean {
    return this._value === other.value
  }
}
