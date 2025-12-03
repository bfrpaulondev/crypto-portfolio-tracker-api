import { User } from '../entities/User'
import { Email } from '../value-objects/Email'

export interface IUserRepository {
  findByEmail(email: Email): Promise<User | null>
  findById(id: string): Promise<User | null>
  save(user: User): Promise<User>
}
