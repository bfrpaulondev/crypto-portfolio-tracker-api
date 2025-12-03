import { Email } from "../value-objects/Email.js"

export type UserProps = {
  name: string
  email: Email
  passwordHash: string
  createdAt?: Date
  updatedAt?: Date
}

export class User {
  public readonly id?: string
  public readonly name: string
  public readonly email: Email
  public readonly passwordHash: string
  public readonly createdAt: Date
  public readonly updatedAt: Date

  constructor(props: UserProps, id?: string) {
    this.id = id
    this.name = props.name
    this.email = props.email
    this.passwordHash = props.passwordHash
    this.createdAt = props.createdAt ?? new Date()
    this.updatedAt = props.updatedAt ?? new Date()
  }
}
