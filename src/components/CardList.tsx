import styled from 'styled-components';
import Card from './Card';

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 15px;
`;

const CardContainer = styled.div`
  > * {
    margin-bottom: 10px;
  }
`;

const NameTitle = styled.p`
  font-size: 1.3rem;
  text-align: center;
  margin-bottom: 10px;
  font-weight: bold;
`;

const rarityMarks = {
  normal: { label: '노말', background: '#686868', color: '#fff' },
  rare: { label: '레어', background: '#3bb761', color: '#092314' },
  epic: { label: '에픽', background: '#c92c42', color: '#fff' },
  unique: {
    label: '유니크',
    background: 'linear-gradient(110deg, #9ce0d7, #c9b3ee)',
    color: '#23344e',
  },
  legendary: {
    label: '레전더리',
    background: 'linear-gradient(110deg, #d98a26, #fff0a4 48%, #e7a238)',
    color: '#3d2208',
  },
} satisfies Record<Card['rarity'], { label: string; background: string; color: string }>;

const RarityMark = styled.p`
  font-size: 1.2rem;
  text-align: center;
  padding: 2px 5px;
  border-radius: 5px;
`;

interface CardListProps {
  cards: Card[];
}

export default function CardList({ cards }: CardListProps) {
  return (
    <Container>
      {cards.map(({ id, name, imageURL, rarity }) => {
        const { label, background, color } = rarityMarks[rarity] ?? rarityMarks.normal;

        return (
          <CardContainer key={id}>
            <NameTitle>{name}</NameTitle>
            <Card src={imageURL} rarity={rarity} />
            <RarityMark style={{ background, color }}>{label}</RarityMark>
          </CardContainer>
        );
      })}
    </Container>
  );
}
