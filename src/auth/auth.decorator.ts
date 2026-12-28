import { SetMetadata } from '@nestjs/common';

export const CHECK_POLICY_KEY = 'check_policy';
export const CheckPolicy = (action: string) => SetMetadata(CHECK_POLICY_KEY, action);

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);