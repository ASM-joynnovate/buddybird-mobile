import { useQueryClient } from '@tanstack/react-query';

import { getParrotListOptions } from '@/hooks/apis/parrots';
import { getMeOptions, useUpdateMe } from '@/hooks/apis/users';

import { AUTO_NICKNAME_MAX_ATTEMPTS } from '@/config/policy';
import { autoNickname } from '@/screens/onboarding/utils/auto-nickname';
import { reportError } from '@/services/telemetry/client';
import { useDeviceSettingsStore } from '@/stores/device-settings';
import { isDuplicateNickname } from '@/utils/nickname';

/** 닉네임 자동 지정 Hook */
const useAssignAutoNickname = () => {
	const queryClient = useQueryClient();

	const { mutateAsync: updateMe } = useUpdateMe();

	const locale = useDeviceSettingsStore((state) => state.locale);

	/** 닉네임 없는 계정에 닉네임 지정 함수 */
	const assignAutoNickname = async () => {
		try {
			const latestParrotList = await queryClient.query({ ...getParrotListOptions(), staleTime: 0 });
			const parrotNames = latestParrotList.map((parrot) => parrot.name);

			for (let attempt = 0; attempt < AUTO_NICKNAME_MAX_ATTEMPTS; attempt += 1) {
				// 재시도 사이 직접 지정한 닉네임 보존
				const latestMe = await queryClient.query({ ...getMeOptions(), staleTime: 0 });

				if (latestMe.nickname) {
					return;
				}

				const nickname = autoNickname(parrotNames, locale, attempt > 0);

				if (!nickname) {
					continue;
				}

				try {
					await updateMe({ data: { nickname } });

					return;
				} catch (e) {
					if (!isDuplicateNickname(e)) {
						throw e;
					}
				}
			}

			reportError(new Error('Auto nickname attempts exhausted'), 'auto_nickname_assign');
		} catch (e) {
			reportError(e, 'auto_nickname_assign');
		}
	};

	return assignAutoNickname;
};

export default useAssignAutoNickname;
