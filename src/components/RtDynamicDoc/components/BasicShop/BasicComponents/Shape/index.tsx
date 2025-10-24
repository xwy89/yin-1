import React, { memo } from 'react';
import classnames from 'classnames';
import ani from '../animate.css';
import { IImageConfig } from './schema';

const Shape = memo((props: IImageConfig) => {
  const {
    cpName,
    shape,
    fill,
    stroke,
    strokeType,
    strokeWidth,
    width,
    round = 0,
    animation,
    animationTurn,
    delay
  } = props;
  return shape !== 'line' ?
    <div
      style={{
        borderRadius: shape === 'circle' ? '50%' : round,
        width: shape === 'triangle' ? '0' : '100%',
        height: shape === 'triangle' ? '0' : '100%',
        backgroundColor: shape === 'triangle' ? 'transparent' : fill,
        borderStyle: `${strokeType}`,
        borderColor: shape === 'triangle' ? `transparent transparent ${stroke} transparent` : stroke,
        borderWidth: shape === 'triangle' ? `${width}px` : `${strokeWidth}px`,
        position: 'relative',
        animationIterationCount: animationTurn,
        animationDelay: delay + 's'
      }}
      className={classnames(animation !== 'none' && ani[`animate__${animation}`])}
      /> :
      <div
      style={{
        borderRadius: round,
        width: '100%',
        height: '0',
        borderStyle: `${strokeType}`,
        borderColor: stroke,
        borderWidth: `${strokeWidth}px`,
        position: 'absolute',
        top: '50%',
        transform: `translateY(-50%)`,
        animationIterationCount: animationTurn,
        animationDelay: delay + 's'
      }}
      className={classnames(animation !== 'none' && ani[`animate__${animation}`])}
      />
})

export default Shape;
