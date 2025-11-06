export interface UserType  {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  password: string;
};

type UserRole = UserRoleEnum.ADMIN | UserRoleEnum.STAFF | UserRoleEnum.SUPERADMIN;

export enum UserRoleEnum {
  ADMIN = 'admin',
  STAFF = 'staff',
  SUPERADMIN = 'superAdmin',
}