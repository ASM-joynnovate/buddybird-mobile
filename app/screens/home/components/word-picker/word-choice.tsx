import type { ComponentType } from 'react';

import { StyleSheet, View } from 'react-native';

import type { Word } from '@/types/apis/words';

import { useTranslation } from 'react-i18next';

import { CheckIcon } from 'lucide-react-native';
import type { SvgProps } from 'react-native-svg';

import { ChoiceCard } from '@/screens/home/components/choice-card';
import { colors, font, radius } from '@/theme';

import { Copy } from '@/components/ui/copy';

import HelloIcon from '@assets/images/icons/words/01-hello.svg';
import HiIcon from '@assets/images/icons/words/02-hi.svg';
import LoveYouIcon from '@assets/images/icons/words/03-love-you.svg';
import HeyIcon from '@assets/images/icons/words/04-hey.svg';
import HiThereIcon from '@assets/images/icons/words/05-hi-there.svg';
import WellDoneIcon from '@assets/images/icons/words/06-well-done.svg';
import ThankYouIcon from '@assets/images/icons/words/07-thank-you.svg';
import GoodIcon from '@assets/images/icons/words/08-good.svg';
import BestIcon from '@assets/images/icons/words/09-best.svg';
import CongratsIcon from '@assets/images/icons/words/10-congrats.svg';
import WhatsUpIcon from '@assets/images/icons/words/11-whats-up.svg';
import ListenIcon from '@assets/images/icons/words/12-listen.svg';
import RepeatIcon from '@assets/images/icons/words/13-repeat.svg';
import SingIcon from '@assets/images/icons/words/14-sing.svg';
import StartIcon from '@assets/images/icons/words/15-start.svg';
import RestIcon from '@assets/images/icons/words/16-rest.svg';
import GoodMorningIcon from '@assets/images/icons/words/17-good-morning.svg';
import YummyIcon from '@assets/images/icons/words/18-yummy.svg';
import LetsPlayIcon from '@assets/images/icons/words/19-lets-play.svg';
import SeeYouIcon from '@assets/images/icons/words/20-see-you.svg';

const ICON_SIZE = 34;

const wordIcons: ComponentType<SvgProps>[] = [
	HelloIcon,
	HiIcon,
	LoveYouIcon,
	HeyIcon,
	HiThereIcon,
	WellDoneIcon,
	ThankYouIcon,
	GoodIcon,
	BestIcon,
	CongratsIcon,
	WhatsUpIcon,
	ListenIcon,
	RepeatIcon,
	SingIcon,
	StartIcon,
	RestIcon,
	GoodMorningIcon,
	YummyIcon,
	LetsPlayIcon,
	SeeYouIcon,
];

interface Props {
	word: Word;
	index: number;
	selected: boolean;
	onSelect: (id: string) => void;
}

/**
 * 단어 선택 타일 컴포넌트
 * @param word 표시할 단어
 * @param index 목록에서 단어 순서
 * @param selected 선택 여부
 * @param onSelect 단어 선택 시 실행할 함수
 */
const WordChoice = ({ word, index, selected, onSelect }: Props) => {
	const { t } = useTranslation();

	const WordIcon = wordIcons[index % wordIcons.length];

	return (
		<ChoiceCard
			selected={selected}
			cornerRadius="tile"
			onPress={() => onSelect(word.id)}
			accessibilityLabel={t('session.start.selectWord', { name: word.name })}
			style={styles.cardContainer}
			contentStyle={styles.card}
		>
			<WordIcon width={ICON_SIZE} height={ICON_SIZE} />
			<Copy style={styles.name}>{word.name}</Copy>

			{selected && (
				<View style={styles.checkBadge}>
					<CheckIcon size={10} color={colors.onFilled} />
				</View>
			)}
		</ChoiceCard>
	);
};

const styles = StyleSheet.create({
	cardContainer: { flexGrow: 1, minWidth: 0 },
	card: {
		minHeight: 84,
		paddingHorizontal: 6,
		paddingVertical: 12,
		alignItems: 'center',
		justifyContent: 'center',
		gap: 6,
	},
	name: { fontFamily: font.extraBold, fontSize: 12.5, lineHeight: 16, textAlign: 'center', width: '100%' },
	checkBadge: {
		position: 'absolute',
		top: 6,
		right: 6,
		width: 16,
		height: 16,
		borderRadius: radius.pill,
		backgroundColor: colors.orange,
		alignItems: 'center',
		justifyContent: 'center',
	},
});

export default WordChoice;
