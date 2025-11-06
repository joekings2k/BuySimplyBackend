import { SetMetadata } from '@nestjs/common';
import { UserRoleEnum } from '../../types/user.type';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRoleEnum[]) => SetMetadata(ROLES_KEY, roles);
