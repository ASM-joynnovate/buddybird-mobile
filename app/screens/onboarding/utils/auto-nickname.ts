import type { Locale } from '@/types/locale';

import { AUTO_NICKNAME_NUMBER_MAX, NICKNAME_MAX_LENGTH } from '@/config/policy';
import {
	DEFAULT_PARROT_NICKNAME_SUFFIX,
	DEFAULT_RANDOM_NICKNAME_WORDS,
	PARROT_NICKNAME_SUFFIXES,
	RANDOM_NICKNAME_WORDS,
} from '@/screens/onboarding/utils/auto-nickname-words';
import { normalizeNickname } from '@/utils/nickname';

/** 앞에서부터 글자 수만큼 자르는 함수 */
const sliceCharacters = (text: string, length: number) => {
	return Array.from(text).slice(0, length).join('').trimEnd();
};

/** 목록에서 하나를 무작위 선택하는 함수 */
const randomPick = <T>(candidates: readonly T[]) => {
	return candidates[Math.floor(Math.random() * candidates.length)];
};

/** 닉네임 규칙 밖 문자 제거 함수 */
const stripNicknameCharacters = (text: string) => {
	const normalizedText = text.normalize('NFC');

	// 결합 문자를 지우면 글자가 깨지므로 이름 제외
	if (/\p{M}/u.test(normalizedText)) {
		return '';
	}

	return normalizedText
		.replace(/[^\p{L}\p{N}_ ]/gu, '')
		.replace(/ +/g, ' ')
		.trim();
};

/** 앵무새 이름으로 닉네임 생성 함수 */
const parrotNickname = (parrotNames: string[], locale: Locale, numberText: string) => {
	const suffix = PARROT_NICKNAME_SUFFIXES[locale] ?? DEFAULT_PARROT_NICKNAME_SUFFIX;
	const joinedNames = parrotNames.map(stripNicknameCharacters).join('');
	const nicknameBaseLength = NICKNAME_MAX_LENGTH - Array.from(suffix).length - numberText.length;
	const nicknameBase = sliceCharacters(joinedNames, nicknameBaseLength);

	return nicknameBase ? normalizeNickname(`${nicknameBase}${suffix}${numberText}`) : null;
};

/** 형용사와 명사로 무작위 닉네임 생성 함수 */
const randomNickname = (locale: Locale, numberText: string) => {
	const nicknameWords = RANDOM_NICKNAME_WORDS[locale] ?? DEFAULT_RANDOM_NICKNAME_WORDS;
	const wordPairsLength = NICKNAME_MAX_LENGTH - numberText.length;
	const wordPairs = nicknameWords.adjectives
		.flatMap((adjective) =>
			nicknameWords.nouns.map((noun) =>
				(nicknameWords.nounFirst ? [noun, adjective] : [adjective, noun]).join(nicknameWords.separator),
			),
		)
		.filter((wordPair) => Array.from(wordPair).length <= wordPairsLength);

	return wordPairs.length > 0 ? normalizeNickname(`${randomPick(wordPairs)}${numberText}`) : null;
};

/** 자동 닉네임 생성 함수 */
export const autoNickname = (parrotNames: string[], locale: Locale, withNumber: boolean) => {
	const numberText = withNumber ? String(Math.floor(Math.random() * AUTO_NICKNAME_NUMBER_MAX) + 1) : '';

	return parrotNickname(parrotNames, locale, numberText) ?? randomNickname(locale, numberText);
};
