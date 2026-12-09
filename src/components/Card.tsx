import { useState, type CSSProperties, type MouseEvent } from 'react';
import styled from 'styled-components';

const CardContainer = styled.div`
  --light-x: calc(var(--pointer-x) * 100%);
  --light-y: calc(var(--pointer-y) * 100%);
  --sweep-x: calc((1 - var(--pointer-x)) * 100%);
  --sweep-y: calc((1 - var(--pointer-y)) * 100%);
  position: relative;
  isolation: isolate;
  width: 250px;
  height: 420px;
  border: 1px solid #030303;
  border-radius: 10px;
  transition: transform 100ms;
  overflow: hidden;

  &[data-hovered='true'] {
    transform: perspective(300px)
      rotateX(calc((0.5 - var(--pointer-y)) * 10deg))
      rotateY(calc((var(--pointer-x) - 0.5) * 10deg));
  }
`;

const CardContent = styled.div`
  position: absolute;
  inset: 0;
  background-size: cover;
  pointer-events: none;
`;

const CardReflection = styled.div`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  opacity: 0;
  pointer-events: none;
  transition: opacity 140ms ease-out;

  ${CardContainer}[data-hovered='true'] & {
    opacity: var(--reflection-opacity, 1);
  }
`;

const CardLight = styled(CardReflection)`
  background: radial-gradient(
    circle at var(--light-x) var(--light-y),
    #fff7e15c,
    #fff7e127 22%,
    transparent 51%
  );

  ${CardContainer}:not([data-rarity='normal']) & {
    --reflection-opacity: 0.55;
  }
`;

const CardRareFoil = styled(CardReflection)`
  background-image:
    linear-gradient(108deg, transparent 24%, #edaf5033 27%, #ffe2a79c 30%, #b46df77a 34%, transparent 38%),
    linear-gradient(108deg, transparent 57%, #7c4ac74d 61%, #dfb3fa8c 65%, #f6bd6959 69%, transparent 73%);
  background-size: 185% 135%;
  background-position: var(--sweep-x) var(--sweep-y);

  ${CardContainer}[data-rarity='epic'] & {
    --reflection-opacity: 0.36;
  }
`;

const CardEpicGrid = styled(CardReflection)`
  background-image:
    repeating-linear-gradient(90deg, transparent 0 31px, #8573e14d 35px, #cbdcf3aa 38px, #849ffb69 41px, transparent 47px),
    repeating-linear-gradient(0deg, transparent 0 42px, #9f6ad047 47px, #f4a3d6a6 50px, #f5c6945c 54px, transparent 60px);
  background-position:
    calc(var(--pointer-x) * -68px) center,
    center calc(var(--pointer-y) * -82px);
  mask-image: radial-gradient(
    ellipse at var(--light-x) var(--light-y),
    #000 10%,
    #000c 35%,
    transparent 83%
  );

  ${CardContainer}[data-rarity='legendary'] & {
    --reflection-opacity: 0.22;
  }
`;

const CardUniqueFoil = styled(CardReflection)`
  --pearl-hue: calc(160deg + var(--pointer-x) * 125deg);
  background-image:
    linear-gradient(
      calc(107deg + var(--pointer-y) * 38deg),
      transparent 27%,
      hsl(var(--pearl-hue) 71% 55% / 0.14) 36%,
      hsl(var(--pearl-hue) 76% 60% / 0.56) 45%,
      hsl(calc(var(--pearl-hue) + 20deg) 75% 80% / 0.62) 50%,
      hsl(calc(var(--pearl-hue) + 28deg) 69% 62% / 0.48) 56%,
      hsl(calc(var(--pearl-hue) + 34deg) 65% 54% / 0.12) 65%,
      transparent 72%
    );
  background-size: 180% 136%;
  background-position: var(--sweep-x) var(--sweep-y);
  box-shadow: inset 0 0 0 1px hsl(var(--pearl-hue) 55% 69% / 0.62);
`;

const CardLegendaryFoil = styled(CardReflection)`
  background:
    repeating-linear-gradient(125deg, #fff4d519 0 1px, transparent 1px 5px),
    conic-gradient(
      from calc(var(--pointer-x) * 185deg + var(--pointer-y) * 95deg - 90deg)
        at var(--light-x) var(--light-y),
      #eab05a05, #eab05a55, #ed749b55, #805cdd59,
      #49c8db59, #e8c76c55, #eab05a05
    );
  box-shadow: inset 0 0 0 1px #deb46cab, inset 0 0 8px #d8953f4d;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(
      117deg,
      transparent 43%,
      #e9b46133 47%,
      #f5dfab66 50%,
      #83d6de33 53%,
      transparent 57%
    );
    background-size: 225% 100%;
    background-position: var(--sweep-x) center;
  }
`;

interface CardProps {
  src: string;
  rarity: Card['rarity'];
}

export default function Card({ src, rarity }: CardProps) {
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5, active: false });

  const handleMouseMove = ({ nativeEvent, currentTarget }: MouseEvent<HTMLDivElement>) => {
    setPointer({
      x: Math.max(0, Math.min(1, nativeEvent.offsetX / currentTarget.clientWidth)),
      y: Math.max(0, Math.min(1, nativeEvent.offsetY / currentTarget.clientHeight)),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setPointer(previous => ({ ...previous, active: false }));
  };

  const reflectionStyle = {
    '--pointer-x': pointer.x,
    '--pointer-y': pointer.y,
  } as CSSProperties;

  return (
    <CardContainer
      data-rarity={rarity}
      data-hovered={pointer.active}
      style={reflectionStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <CardContent style={{ backgroundImage: `url(${src})` }} />
      {(rarity === 'rare' || rarity === 'epic') && <CardRareFoil />}
      {(rarity === 'epic' || rarity === 'legendary') && <CardEpicGrid />}
      <CardLight />
      {rarity === 'unique' && <CardUniqueFoil />}
      {rarity === 'legendary' && <CardLegendaryFoil />}
    </CardContainer>
  );
}
