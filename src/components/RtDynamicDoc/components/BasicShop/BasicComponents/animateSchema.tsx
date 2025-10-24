export type TAnimateSelectKeyType =
'scale' |
'bounce' |
'rotate' |
'rubberBand' |
'fadeInDown' |
'fadeInLeft' |
'fadeInRight' |
'fadeInUp' |
'flipInX' |
'flipInY' |
'hinge' |
'zoomIn' |
'none';

export const animateSchema = {
    editData: [
        {
            "key": "animation",
            "name": "动画",
            "type": "Select",
            "range": [
              {
                key: 'none',
                text: '无动画',
              },
              {
                key: 'scale',
                text: '缩放',
              },
              {
                key: 'bounce',
                text: '弹跳',
              },
              {
                key: 'rotate',
                text: '旋转',
              },
              {
                key: 'rubberBand',
                text: '拉伸'
              },
              {
                key: 'fadeInDown',
                text: '向下渐显'
              },
              {
                key: 'fadeInLeft',
                text: '向右渐显'
              },
              {
                key: 'fadeInRight',
                text: '向左渐显'
              },
              {
                key: 'fadeInUp',
                text: '向上渐显'
              },
              {
                key: 'flipInX',
                text: 'X轴翻转'
              },
              {
                key: 'flipInY',
                text: 'Y轴翻转'
              },
              {
                key: 'hinge',
                text: '悬挂掉落'
              },
              {
                key: 'zoomIn',
                text: '放大进入'
              }
            ],
        },
        {
        "key": "animationTurn",
        "name": "动画次数",
        "type": "Number"
        },
        {
        "key": "delay",
        "name": "动画延迟",
        "type": "Number"
        },
    ],
    default: {
        animation: "none",
        animationTurn: 1,
        delay: 0
    }
}
